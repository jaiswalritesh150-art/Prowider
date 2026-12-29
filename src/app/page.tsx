
import { ThemeToggle } from "@/components/theme-prowider";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Gauge,
  Layers3,
  LockKeyhole,
  Repeat2,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { Brand } from "@/components/brand";

const steps = [
  {
    number: "01",
    title: "Customer submits a request",
    description:
      "Customers choose a service and share their requirements through a simple enquiry form.",
    icon: Layers3,
  },
  {
    number: "02",
    title: "Smart distribution",
    description:
      "Prowider follows predefined rules, mandatory providers and fair rotation.",
    icon: Zap,
  },
  {
    number: "03",
    title: "Providers receive leads",
    description:
      "Matched providers can access their assigned enquiries in their own workspace.",
    icon: Users,
  },
];

const benefits = [
  {
    icon: Repeat2,
    title: "Fair lead rotation",
    description: "Distribute optional provider slots through persistent rotation.",
  },
  {
    icon: Gauge,
    title: "Monthly quota control",
    description: "Keep provider allocations within their configured monthly limits.",
  },
  {
    icon: LockKeyhole,
    title: "Private workspaces",
    description: "Providers access only the enquiries assigned to them.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen overflow-hidden">
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Brand />

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#how" className="transition hover:text-violet-700">
              How it works
            </a>
            <a href="#services" className="transition hover:text-violet-700">
              Services
            </a>
            <a href="#providers" className="transition hover:text-violet-700">
              For providers
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />

            <Link
              href="/login"
              className="hidden text-sm font-semibold text-slate-700 transition hover:text-violet-700 sm:block"
            >
              Sign in
            </Link>

            <Link
              href="/request-service"
              className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5 hover:bg-violet-700"
            >
              Get started <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative">
          <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-violet-200/40 blur-3xl" />
          <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-cyan-100/50 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-4 py-2 text-xs font-semibold text-violet-700 shadow-sm">
                <Sparkles className="h-4 w-4" />
                Smarter lead distribution
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </div>

              <h1 className="max-w-2xl text-5xl font-bold leading-[1.08] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
                Every enquiry deserves the{" "}
                <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  right connection.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
                One simple platform to collect service enquiries and
                distribute them fairly among eligible providers. No manual
                follow-ups. No guesswork.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/request-service"
                  className="group inline-flex items-center gap-3 rounded-full bg-slate-950 px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-slate-900/15 transition hover:-translate-y-1 hover:bg-violet-700"
                >
                  Submit an enquiry
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-4 text-sm font-semibold text-slate-800 transition hover:border-violet-300 hover:bg-violet-50"
                >
                  Join as provider
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-slate-500">
                {[
                  "Simple enquiry process",
                  "Fair provider rotation",
                  "Quota-aware allocation",
                ].map((item) => (
                  <span key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Allocation illustration */}
            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-violet-200/60 via-white to-cyan-100/70 blur-2xl" />

              <div className="relative rounded-[2rem] border border-white bg-white p-5 shadow-2xl shadow-slate-300/60 sm:p-8">
                <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                      Allocation overview
                    </p>
                    <h2 className="mt-1 text-lg font-bold text-slate-900">
                      Lead distribution
                    </h2>
                  </div>

                  <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                    Rule-based
                  </span>
                </div>

                <div className="mt-6 rounded-2xl border border-violet-100 bg-gradient-to-r from-violet-50 to-indigo-50 p-5">
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-violet-600 text-white shadow-lg shadow-violet-600/20">
                      <Layers3 className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="text-xs font-medium text-violet-600">
                        Incoming enquiry
                      </p>
                      <p className="font-bold text-slate-900">
                        Service request received
                      </p>
                    </div>

                    <CheckCircle2 className="ml-auto h-5 w-5 text-emerald-600" />
                  </div>
                </div>

                <div className="my-5 flex items-center gap-3">
                  <div className="h-px flex-1 bg-slate-200" />
                  <span className="text-xs font-medium text-slate-400">
                    ELIGIBILITY & ROTATION
                  </span>
                  <div className="h-px flex-1 bg-slate-200" />
                </div>

                <div className="space-y-3">
                  {[
                    ["Provider 01", "Mandatory provider"],
                    ["Provider 02", "Rotation selection"],
                    ["Provider 03", "Rotation selection"],
                  ].map(([name, detail], index) => (
                    <div
                      key={name}
                      className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5"
                    >
                      <div className="grid h-10 w-10 place-items-center rounded-xl bg-white text-sm font-bold text-violet-700 shadow-sm">
                        0{index + 1}
                      </div>

                      <div className="flex-1">
                        <p className="text-sm font-bold text-slate-800">
                          {name}
                        </p>
                        <p className="text-xs text-slate-500">{detail}</p>
                      </div>

                      <Check className="h-5 w-5 text-emerald-600" />
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-3 rounded-xl bg-slate-950 p-4 text-white">
                  <div className="grid h-9 w-9 place-items-center rounded-lg bg-white/10">
                    <Repeat2 className="h-4 w-4 text-cyan-300" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold">Fair distribution</p>
                    <p className="text-xs text-slate-400">
                      Based on configured allocation rules
                    </p>
                  </div>

                  <Sparkles className="ml-auto h-5 w-5 text-violet-300" />
                </div>

                <p className="mt-4 text-center text-[11px] text-slate-400">
                  Illustrative workflow · Actual allocation depends on
                  eligibility and quota
                </p>
              </div>

              <div className="absolute -bottom-7 -left-5 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:flex">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                </div>

                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Transparent rules
                  </p>
                  <p className="text-xs text-slate-500">
                    Consistent allocation logic
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="border-y border-slate-200 bg-white py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">
                Simple by design
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                From enquiry to connection in three steps.
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                A clear workflow that helps customers and providers connect
                without unnecessary complexity.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {steps.map(({ number, title, description, icon: Icon }) => (
                <article
                  key={number}
                  className="group rounded-3xl border border-slate-200 bg-slate-50/70 p-8 transition duration-300 hover:-translate-y-2 hover:border-violet-200 hover:bg-white hover:shadow-xl hover:shadow-violet-100/60"
                >
                  <div className="flex items-center justify-between">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-violet-100 text-violet-700 transition group-hover:bg-violet-600 group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>

                    <span className="text-3xl font-bold text-slate-200">
                      {number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-bold text-slate-900">
                    {title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="relative py-24">
          <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-violet-100/70 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">
                  Explore Prowider
                </span>

                <h2 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">
                  Find the service you need.
                </h2>

                <p className="mt-3 text-slate-600">
                  Submit a request and let the allocation process do the work.
                </p>
              </div>

              <Link
                href="/request-service"
                className="inline-flex items-center gap-2 text-sm font-bold text-violet-700 hover:text-violet-900"
              >
                All service requests <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {[1, 2, 3].map((number) => (
                <Link
                  key={number}
                  href="/request-service"
                  className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-100/70"
                >
                  <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-violet-50 transition group-hover:scale-150" />

                  <div className="relative flex items-center justify-between">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-950 text-lg font-bold text-white">
                      0{number}
                    </div>

                    <ArrowUpRight className="h-5 w-5 text-slate-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-600" />
                  </div>

                  <h3 className="relative mt-8 text-xl font-bold text-slate-900">
                    Service category {number}
                  </h3>

                  <p className="relative mt-2 text-sm leading-6 text-slate-500">
                    Tell us what you need and submit your service enquiry.
                  </p>

                  <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-bold text-violet-700">
                    Request service <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Provider benefits */}
        <section id="providers" className="bg-slate-950 py-24 text-white">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-2 lg:items-center lg:px-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-violet-300">
                For service providers
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-5xl">
                Spend less time chasing leads.
                <span className="text-violet-300"> Focus on your work.</span>
              </h2>

              <p className="mt-6 max-w-lg leading-8 text-slate-400">
                Get a dedicated workspace to view your assigned enquiries,
                monitor monthly quota usage and manage your lead activity.
              </p>

              <Link
                href="/register"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-violet-100"
              >
                Apply as a provider <ArrowRight className="h-4 w-4" />
              </Link>

              <p className="mt-4 text-xs text-slate-500">
                Provider registrations are subject to administrator approval.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {benefits.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-white/10 bg-white/[0.05] p-6 transition hover:border-violet-400/40 hover:bg-white/[0.08]"
                >
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-violet-500/15 text-violet-300">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 font-bold">{title}</h3>

                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-5 py-24">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-violet-700 via-violet-600 to-indigo-700 px-7 py-16 text-center text-white shadow-2xl shadow-violet-300/40 sm:px-14">
            <div className="absolute -left-20 -top-28 h-72 w-72 rounded-full border border-white/10" />
            <div className="absolute -bottom-40 -right-10 h-96 w-96 rounded-full border border-white/10" />

            <div className="relative">
              <Sparkles className="mx-auto h-8 w-8 text-violet-200" />

              <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold sm:text-5xl">
                Ready to make every connection count?
              </h2>

              <p className="mx-auto mt-5 max-w-xl leading-7 text-violet-100">
                Start with a service enquiry or apply to join the provider
                network.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href="/request-service"
                  className="rounded-full bg-white px-7 py-3.5 text-sm font-bold text-violet-700 transition hover:-translate-y-1 hover:bg-violet-50"
                >
                  Get started
                </Link>

                <Link
                  href="/register"
                  className="rounded-full border border-white/40 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Become a provider
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-9 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div>
            <Brand />
            <p className="mt-2 text-xs text-slate-500">
              Smarter connections. Fairer distribution.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500">
            <Link href="/request-service" className="hover:text-violet-700">
              Request a service
            </Link>

            <Link href="/register" className="hover:text-violet-700">
              Provider registration
            </Link>

            <Link href="/login" className="hover:text-violet-700">
              Sign in
            </Link>
          </div>

          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} Prowider
          </p>
        </div>
      </footer>
    </div>
  );
}
