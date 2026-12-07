import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AdminLoginForm } from "@/components/AdminLoginForm";

export const metadata: Metadata = pageMetadata({
  title: 'Admin Login | Pooptopia',
  description: 'Sign in to edit existing Woof to Waste blog posts on the Pooptopia website.',
  path: '/login',
  noIndex: true,
});


export default function LoginPage() {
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
