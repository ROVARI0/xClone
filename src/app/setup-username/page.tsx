"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export const authStyles = {
  input:
    "border-4 border-black px-3 py-4 w-full text-black text-sm font-semibold focus:outline-none transition",
  button:
    "w-full bg-black text-white font-bold py-4 border-4 border-black hover:bg-white hover:text-black transition cursor-pointer",
};

export default function SetupUsernamePage() {
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    if (!username.trim()) {
      toast.error("Username field is required!");
      return;
    }

    setLoading(true);

    try {
      await axios.post("/api/auth/setup-username", {
        username,
      });
      toast.success("Username selected successfully");
      router.replace("/feed");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data.error);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4 bg-white">
      <div className="w-full max-w-md border-4 border-black p-6 space-y-6 shadow-[8px_8px_0px_black]">
        <h1 className="text-3xl font-extrabold text-black text-center uppercase">
          Setup Username
        </h1>
        <form className="space-y-4" onSubmit={handleSubmit}> 
          <input
            type="text"
            placeholder="Choose your name"
            autoComplete="off"
            className={authStyles.input}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <button disabled={loading} className={authStyles.button}>
            {loading ? "Saving.." : "Continue"}
          </button>
        </form>
      </div>
    </main>
  );
}
