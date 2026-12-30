"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <div role="alert" className="dark-scope min-h-screen mx-auto max-w-md p-10 text-center"><h1 className="text-xl font-semibold">Could not load your workspace</h1><p className="my-3 text-slate-400">Please try again in a moment.</p><button className="btn" onClick={reset}>Try again</button></div>;
}
