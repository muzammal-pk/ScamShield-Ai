import { ScanDesk } from "@/components/scan-desk";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-6 py-12">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">ScamShield AI</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Detect the threat. Understand the risk. Stay protected.
        </p>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Paste a message, check one link, or add one screenshot. The result
          shows the risk, the evidence, the explanation, and safe next steps.
          The link check does not open the link.
        </p>
      </header>
      <ScanDesk />
    </main>
  );
}
