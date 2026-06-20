import { requireAuth } from "@/server-actions/requireAuth";
import Sidebar from "../../components/general/Sidebar";
import MobileMenu from "../../components/general/MobileMenu";

export default async function ProtectedRoute({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  await requireAuth();
  return (
    <div className="mt-15">
      {children}
      <Sidebar />
      <MobileMenu />
      {/* <ProfileModal/> */}
    </div>
  );
}
