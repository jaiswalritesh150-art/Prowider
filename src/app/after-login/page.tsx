import { redirect } from "next/navigation";
import { requireRole } from "@/lib/auth";
export const dynamic = "force-dynamic";
export default async function AfterLogin() {
  if (await requireRole("ADMIN")) redirect("/admin");
  if (await requireRole("PROVIDER")) redirect("/provider");
  redirect("/login");
}
