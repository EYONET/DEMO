import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AdminShell from "@/app/admin/admin-shell";
import ChangePasswordForm from "@/app/admin/account/change-password-form";
import { getStaffSession } from "@/lib/staff-auth";

export const metadata: Metadata = {
  title: "My account | Crown Cleaning Solutions",
  robots: { index: false, follow: false },
};

export default async function AdminAccountPage() {
  const { user, role } = await getStaffSession();

  if (!user) redirect("/admin/login");
  if (!role) redirect("/admin/login?error=access");

  return (
    <AdminShell userEmail={user.email ?? ""} role={role}>
      <div className="cms-page">
        <div className="admin-title-row">
          <div>
            <div className="eyebrow">Staff workspace</div>
            <h1>My account</h1>
            <p>Signed in as {user.email}. Change your password here.</p>
          </div>
        </div>
        <article className="cms-card">
          <div className="cms-card-heading">
            <h3>Change password</h3>
          </div>
          <ChangePasswordForm />
        </article>
      </div>
    </AdminShell>
  );
}
