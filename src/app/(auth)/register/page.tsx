"use client";
import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export const authStyles = {
  input:
    "border-4 border-black px-3 py-4 w-full text-black text-sm font-semibold focus:outline-none transition",
  button:
    "w-full bg-black text-white font-bold py-4 border-4 border-black hover:bg-white hover:text-black transition cursor-pointer",
};

interface RegisterValues {
  name: string;
  email: string;
  password: string;
}

export default function RegisterPage() {
  // ROUTER
  const router = useRouter();

  // TOGGLE EYE BUTTON IN PASSWORD FIELD
  const [showPassword, setShowPassword] = useState(false);

  // INPUT STATES
  const [values, setValues] = useState<RegisterValues>({
    name: "",
    email: "",
    password: "",
  });

  // LOADING STATE
  const [loading, setLoading] = useState(false);

  // FUNCTION TO HANDLECHANGE
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // SUBMIT FUNCTION
  const handleRegister = async (e: React.SubmitEvent) => {
    e.preventDefault();

    if (!values.name || !values.email || !values.password) {
      toast.error("All fields are required!");
      return;
    }

    setLoading(true);

    try {
      const { error } = await authClient.signUp.email({
        name: values.name,
        email: values.email,
        password: values.password,
      });

      if (error) {
        toast.error(error.message as string);
        return;
      }

      toast.success("Registration Successful");

      setValues({ name: "", email: "", password: "" });
      router.replace("/setup-username");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setLoading(false); 
    }
  };
  return (
    <main className="min-h-screen flex items-center justify-center px-4 bg-white">
      <div className="w-full max-w-md border-4 border-black p-6 space-y-6 shadow-[8px_8px_0px_black]">
        <h1 className="text-3xl font-extrabold text-black text-center uppercase">
          Login
        </h1>
        <form className="space-y-4" onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Enter your name"
            autoComplete="off"
            className={authStyles.input}
            name="name"
            value={values.name}
            onChange={handleChange}
          />
          <input
            type="email"
            placeholder="Enter your email"
            autoComplete="off"
            className={authStyles.input}
            name="email"
            value={values.email}
            onChange={handleChange}
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              autoComplete="new-password"
              className={authStyles.input}
              name="password"
              value={values.password}
              onChange={handleChange}
            />
            <button
              disabled={loading}
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute text-sm right-3 top-1/2 -translate-y-1/2 text-black font-bold"
            >
              {showPassword ? "HIDE" : "SHOW"}
            </button>
          </div>

          <button className={authStyles.button} disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>
        <p className="text-center text-sm text-black font-medium">
          Already have an account?{" "}
          <Link href="/login" className="underline hover:text-black">
            Sign-in
          </Link>
        </p>
      </div>
    </main>
  );
}
