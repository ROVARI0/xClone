import { requireAuth } from "@/server-actions/requireAuth";
import Sidebar from "../../components/general/Sidebar";
import MobileMenu from "../../components/general/MobileMenu";
import CreatePostModal from "@/components/modal/CreatePostModal";
import QueryProvider from "@/providers/QueryProvider";

export default async function ProtectedRoute({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  await requireAuth();
  return (
    <div className="mt-15">
      <QueryProvider>
        {children}
        <Sidebar />
        <MobileMenu />
        <CreatePostModal />
      </QueryProvider>
    </div>
  );
}
