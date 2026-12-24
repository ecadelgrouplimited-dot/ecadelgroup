// Facts from akilios.dev and akilios.dev/docs, read on 25 December 2026.
const modes = [
  { name: "Build", text: "Writes software, runs the tests and opens the app in a real browser. A checkpoint lets you undo the whole run in one click." },
  { name: "Work", text: "Makes Word, Excel, PowerPoint and PDF files, and researches with numbered references. It always asks before sending mail." },
  { name: "Motion", text: "Makes video from scenes you can edit one at a time, then exports MP4." },
  { name: "Chat", text: "Answers questions. It has no way to change files or run commands." },
];
const fundi = [
  { title: "Keeps going when a model fails", text: "If a model hits a limit or goes offline, Fundi moves to the next one in your list, then returns when it recovers." },
  { title: "Checks before it says done", text: "Steps in a plan carry their own check, such as a passing test. Fundi refuses an early “done”." },
  { title: "Helps small models", text: "Tools load only when needed, so a small model chooses from about a dozen instead of 45." },
  { title: "Stops at your budget", text: "Set a limit for each conversation and each day. A run stops when it reaches it." },
];
const providers = ["OpenRouter", "SubQ", "Anthropic", "OpenAI", "Google Gemini", "Groq", "Mistral", "xAI", "Kimi", "z.ai", "Together", "Ollama", "LM Studio"];

export default function AkiliDetails() {
  return (
    <>
      <section aria-labelledby="fundi" className="border-t border-white/10 bg-graphite py-20 sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.7fr]">
          <div>
            <h2 id="fundi" className="h-section">Meet Fundi, the harness</h2>
            <p className="mt-6 text-lg leading-relaxed text-platinum/90">Akili OS does not come with a model. You bring one, from a provider or running on your own computer. Fundi gives it a plan, tools and checks.</p>
          </div>
          <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {fundi.map((f) => (
              <li key={f.title} className="border-t-2 border-emerald-deep pt-5">
                <h3 className="font-display text-xl font-semibold text-softwhite">{f.title}</h3>
                <p className="mt-2.5 leading-relaxed text-platinum/90">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section aria-labelledby="modes" className="py-20 sm:py-28">
        <div className="wrap">
          <h2 id="modes" className="h-section">Four ways to work</h2>
          <dl className="mt-10 border-t border-white/15">
            {modes.map((m) => (
              <div key={m.name} className="grid gap-2 border-b border-white/15 py-6 sm:grid-cols-[12rem_1fr]">
                <dt className="font-display text-2xl font-semibold text-emerald-glow">{m.name}</dt>
                <dd className="max-w-[62ch] text-lg leading-relaxed text-platinum/90">{m.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section aria-labelledby="models" className="border-t border-white/10 bg-graphite py-20 sm:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <div>
            <h2 id="models" className="h-section">Works with the model you choose</h2>
            <p className="mt-6 text-lg leading-relaxed text-platinum/90">Thirteen providers are ready to pick from, and any OpenAI-compatible server works too.</p>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 font-display text-lg text-softwhite">{providers.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
          <div>
            <h2 className="h-section">Free, on your computer</h2>
            <p className="mt-6 text-lg leading-relaxed text-platinum/90">Akili OS is free with an account, and needs no card. You pay your model provider directly, or nothing if you run a local model.</p>
            <dl className="mt-7 border-t border-white/15">
              {[["Windows 10 and 11", "Installer. Windows shows a warning on first run, because the app is not code-signed yet."], ["Linux", "One command, checked against the published checksums."], ["macOS", "Can be built from source today."], ["Phone or browser", "Fundi Cloud starts jobs on your computer from anywhere, while the computer is on."]].map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b border-white/15 py-4 sm:grid-cols-[11rem_1fr]"><dt className="font-semibold text-softwhite">{k}</dt><dd className="text-platinum/90">{v}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
