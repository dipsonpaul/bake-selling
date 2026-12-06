import { cookies } from "next/headers";
import { AdminDashboard } from "@/components/admin-dashboard";
import { AdminLoginForm } from "@/components/admin-login-form";
import { COOKIE_NAME, readAdminSessionFromRequest } from "@/lib/admin-auth";
import { listOrders } from "@/lib/excel-store";
import { listProducts } from "@/lib/product-store";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  const fakeRequest = new Request("http://local.admin", {
    headers: token ? { cookie: `${COOKIE_NAME}=${token}` } : {},
  });
  const session = readAdminSessionFromRequest(fakeRequest);

  if (!session) {
    return (
      <div className="mx-auto flex min-h-[70vh] w-full max-w-lg items-center justify-center px-4 pb-28 pt-10 md:pb-16">
        <AdminLoginForm />
      </div>
    );
  }

  const [orders, products] = await Promise.all([listOrders(), listProducts()]);

  return (
    <AdminDashboard
      username={session.username}
      orders={orders}
      products={products}
    />
  );
}
