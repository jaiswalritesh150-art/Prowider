import Link from "next/link";
import { Route } from "lucide-react";
export function Brand() {
  return <Link href="/" className="inline-flex items-center gap-2 text-lg font-bold tracking-tight"><span className="grid h-8 w-8 place-items-center rounded-md bg-violet-600 text-white"><Route aria-hidden className="h-4 w-4" /></span>Prowider</Link>;
}
