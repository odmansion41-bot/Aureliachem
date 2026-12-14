import { getAdminSession } from "@/lib/auth";
import { getAdminBootstrapData, getSiteSettings } from "@/lib/content";
import { AdminPortal } from "@/components/admin/AdminPortal";
import { DEFAULT_SETTINGS } from "@/db/seed-data";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

export default async function AdminLoginPage() {
  const session = await getAdminSession();

  if (session) {
    const data = await getAdminBootstrapData(session);
    return (
      <AdminPortal
        companyName={data.initialSettings.companyName}
        logoUrl={data.initialSettings.logoUrl}
        initialData={data}
      />
    );
  }

  let companyName = DEFAULT_SETTINGS.companyName;
  let logoUrl = DEFAULT_SETTINGS.logoUrl;
  try {
    const settings = await getSiteSettings();
    companyName = settings.companyName || companyName;
    logoUrl = settings.logoUrl || logoUrl;
  } catch {
    // fallback to defaults
  }

  return (
    <AdminPortal
      companyName={companyName}
      logoUrl={logoUrl}
      initialData={null}
    />
  );
}
