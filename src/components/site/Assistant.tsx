import { useEffect, useRef, useState, type FormEvent } from "react";
import { Loader2, MessageCircle, Send, X } from "lucide-react";
import { sendEnquiry } from "@/lib/enquiry";
import { contactInfo, services } from "@/lib/site";

type Message = { role: "user" | "assistant"; content: string };

const field =
  "w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary focus:ring-2 focus:ring-ring/30";
const GREETING =
  "Assalam o Alaikum! I'm Softaculor's AI assistant. Ask me about our services, or tell me about your project.";
const STARTERS = ["What services do you offer?", "I need a website", "How does SEO work?"];

async function askAssistant(mode: "chat" | "brief", messages: Message[]): Promise<string> {
  const response = await fetch("/api/assistant", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    // The server takes 20 messages at most; the latest ones matter.
    body: JSON.stringify({ mode, messages: messages.slice(-12) }),
  });
  if (!response.ok) throw new Error(`Assistant answered ${response.status}`);
  return ((await response.json()) as { reply: string }).reply;
}

const WhatsApp = () => (
  <a
    href={contactInfo.whatsappLink}
    target="_blank"
    rel="noopener noreferrer"
    className="font-semibold text-primary underline underline-offset-2"
  >
    WhatsApp
  </a>
);

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [brief, setBrief] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, busy, brief, sent, failed]);

  const close = () => {
    setOpen(false);
    opener.current?.focus();
  };

  const say = async (text: string) => {
    const content = text.trim();
    if (!content || busy) return;
    const next: Message[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setBusy(true);
    setFailed(false);
    try {
      const reply = await askAssistant("chat", next);
      setMessages([...next, { role: "assistant", content: reply }]);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  const startEnquiry = async () => {
    setBusy(true);
    setFailed(false);
    setSent(false);
    const own = messages.filter((m) => m.role === "user").map((m) => m.content);
    try {
      setBrief(own.length ? await askAssistant("brief", messages) : "");
    } catch {
      setBrief(own.join("\n"));
    } finally {
      setBusy(false);
    }
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    setBusy(true);
    setFailed(false);
    try {
      await sendEnquiry({
        name: value("name"),
        email: value("email"),
        phone: value("phone"),
        service: value("service"),
        message: value("message"),
      });
      setBrief(null);
      setSent(true);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 print:hidden">
      {open && (
        <section
          role="dialog"
          aria-label="Softaculor assistant"
          onKeyDown={(e) => e.key === "Escape" && close()}
          className="mb-3 flex h-[min(34rem,calc(100dvh-7rem))] w-[min(23rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card"
        >
          <header className="flex items-center justify-between bg-navy-gradient px-4 py-3 text-navy-foreground">
            <div>
              <p className="font-bold">Softaculor Assistant</p>
              <p className="text-xs text-navy-muted">AI answers can be wrong</p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close assistant"
              className="rounded-lg p-2 hover:bg-white/10"
            >
              <X className="size-5" />
            </button>
          </header>

          <div ref={log} role="log" className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {[{ role: "assistant", content: GREETING }, ...messages].map((m, i) => (
              <p
                key={i}
                dir="auto"
                className={
                  m.role === "user"
                    ? "ml-auto w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-2xl bg-primary px-3 py-2 text-primary-foreground"
                    : "w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-2xl bg-muted px-3 py-2 text-foreground"
                }
              >
                {m.content}
              </p>
            ))}
            {!messages.length && brief === null && !sent && (
              <div className="flex flex-wrap gap-2">
                {STARTERS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    disabled={busy}
                    onClick={() => say(s)}
                    className="rounded-full border border-border px-3 py-1.5 text-xs font-semibold hover:border-primary hover:text-primary"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            {busy && (
              <p className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="size-4 animate-spin" /> One moment...
              </p>
            )}
            {brief !== null && (
              <form onSubmit={submit} className="space-y-2 rounded-2xl border border-border p-3">
                <p className="font-bold">Check your enquiry</p>
                <p className="text-xs text-muted-foreground">
                  Nothing is sent until you press Send to Softaculor.
                </p>
                <input
                  required
                  name="name"
                  aria-label="Full name"
                  placeholder="Full name"
                  autoComplete="name"
                  maxLength={100}
                  className={field}
                />
                <input
                  required
                  type="email"
                  name="email"
                  aria-label="Email address"
                  placeholder="Email address"
                  autoComplete="email"
                  maxLength={255}
                  className={field}
                />
                <input
                  name="phone"
                  aria-label="Phone or WhatsApp number"
                  placeholder="Phone / WhatsApp (optional)"
                  autoComplete="tel"
                  maxLength={30}
                  className={field}
                />
                <select
                  required
                  name="service"
                  aria-label="Service needed"
                  defaultValue=""
                  className={field}
                >
                  <option value="" disabled>
                    Service needed
                  </option>
                  {services.map((s) => (
                    <option key={s.slug}>{s.name}</option>
                  ))}
                </select>
                <textarea
                  required
                  name="message"
                  aria-label="Project details"
                  placeholder="Tell us about your project"
                  defaultValue={brief}
                  rows={5}
                  maxLength={2000}
                  className={field}
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    disabled={busy}
                    className="rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground disabled:opacity-60"
                  >
                    Send to Softaculor
                  </button>
                  <button
                    type="button"
                    onClick={() => setBrief(null)}
                    className="rounded-full px-3 py-2 text-xs font-semibold text-muted-foreground"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
            {sent && (
              <p role="status" className="rounded-2xl bg-muted px-3 py-2">
                Thank you! Your enquiry has been sent to our team.
              </p>
            )}
            {failed && (
              <p
                role="alert"
                className="rounded-2xl border border-destructive/30 bg-destructive/10 px-3 py-2"
              >
                That didn't work. Please try again, or message us on <WhatsApp />.
              </p>
            )}
          </div>

          {brief === null && (
            <div className="border-t border-border p-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void say(input);
                }}
                className="flex gap-2"
              >
                <input
                  autoFocus
                  dir="auto"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={600}
                  aria-label="Your message"
                  placeholder="Type your message"
                  className={field}
                />
                <button
                  type="submit"
                  disabled={busy || !input.trim()}
                  aria-label="Send message"
                  className="rounded-xl bg-primary px-3 text-primary-foreground disabled:opacity-50"
                >
                  <Send className="size-4" />
                </button>
              </form>
              <div className="mt-2 flex items-center justify-between text-xs">
                <button
                  type="button"
                  disabled={busy}
                  onClick={startEnquiry}
                  className="font-semibold text-primary disabled:opacity-60"
                >
                  Send enquiry
                </button>
                <WhatsApp />
              </div>
            </div>
          )}
        </section>
      )}
      <button
        ref={opener}
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={open ? "Close assistant" : "Chat with our assistant"}
        className="ml-auto flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-glow transition hover:-translate-y-0.5"
      >
        {open ? <X className="size-6" /> : <MessageCircle className="size-6" />}
      </button>
    </div>
  );
}
