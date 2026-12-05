import { MessageAnalyzer } from "@/components/message-analyzer";
import { UrlScanner } from "@/components/url-scanner";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-6 py-12">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">ScamShield AI</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Detect the threat. Understand the risk. Stay protected.
        </p>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Paste a message, or check one link. The link check asks VirusTotal
          and does not open the link.
        </p>
      </header>
      <MessageAnalyzer />
      <UrlScanner />
    </main>
  );
}
