import { isAdminLoggedIn } from "@/lib/admin-auth";

export async function GET() {
  const loggedIn = await isAdminLoggedIn();
  return Response.json({ loggedIn });
}
