import { cookies } from "next/headers";

export const dynamic = "force-dynamic";

export async function GET(request) {
  cookies().delete("sbc_admin");
  return Response.redirect(new URL("/admin/login", request.url), 303);
}
