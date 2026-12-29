import { Suspense } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

async function AuthGuard({ children }: { children: React.ReactNode }) {
  const { userId } = await auth();
  if (!userId) {
    redirect("/sign-in");
  }
  return <>{children}</>;
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-grey-50">
      <Suspense fallback={<div className="w-64 bg-[#1a1a1a]" />}>
        <Sidebar />
      </Suspense>
      <main className="flex-1 flex flex-col">
        <Suspense fallback={<div className="p-6">Loading...</div>}>
          <AuthGuard>{children}</AuthGuard>
        </Suspense>
      </main>
    </div>
  );
}
