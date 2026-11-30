import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AdminLoginForm } from "@/components/AdminLoginForm";
import { isAdminLoggedIn } from "@/lib/admin-auth";

export const metadata: Metadata = {
  title: "Admin Login - Pooptopia",
  description: "Sign in to edit existing Woof to Waste blog posts.",
  robots: { index: false, follow: false },
};

function AdminLoginPanel() {
  return (
    <main className="admin-login-page">
      <section className="admin-login-panel">
        <div className="admin-login-logo" aria-label="Pooptopia">
          <img
            src="/images/logo-header-wordmark.png"
            alt="Pooptopia"
            width={903}
            height={222}
            className="admin-login-wordmark"
          />
          <img
            src="/images/logo-header-mark.png"
            alt=""
            width={698}
            height={698}
            className="admin-login-mark"
          />
        </div>
        <h1>Admin login</h1>
        <AdminLoginForm />
      </section>
    </main>
  );
}

async function AdminGate() {
  if (await isAdminLoggedIn()) {
    redirect("/about/blog");
  }
  return <AdminLoginPanel />;
}

export default function LoginPage() {
  return (
    <Suspense fallback={<AdminLoginPanel />}>
      <AdminGate />
    </Suspense>
  );
}
