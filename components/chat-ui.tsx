"use client";

import { useState } from "react";

type Message = { role: "user" | "assistant"; content: string; references?: { id: string; title: string }[] };

const SUGGESTED_QUESTIONS = [
  "إيه الهدف الأساسي من مبادرة Build With AI؟",
  "اشرحلي فرق استخدام Gemini API وVertex AI في المبادرة.",
  "إيه المتطلبات المطلوبة للمشاركة؟",
  "إزاي الدعم الفني بيتقدم للطلبة؟",
];

export default function ChatUI() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async (text?: string) => {
    const content = (text ?? input).trim();
    if (!content || loading) return;

    const nextMessages = [...messages, { role: "user", content } as Message];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const data = await res.json();
      const reply = data.reply ?? "حصلت مشكلة أثناء تجهيز الرد. حاول تاني.";
      setMessages([...nextMessages, { role: "assistant", content: reply, references: data.references }]);
    } catch {
      setMessages([...nextMessages, { role: "assistant", content: "حصل خطأ في الاتصال بالخادم." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-4">
      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <h1 className="text-2xl font-bold">AI Assistant</h1>
        <p className="mt-1 text-slate-600">مساعد دقيق مبني فقط على المحتوى الرسمي لمبادرة Build With AI.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {SUGGESTED_QUESTIONS.map((q) => (
          <button key={q} onClick={() => sendMessage(q)} className="rounded-full border bg-white px-4 py-2 text-sm hover:bg-slate-100">
            {q}
          </button>
        ))}
      </div>

      <div className="min-h-[360px] rounded-2xl bg-white p-4 shadow-sm">
        <div className="space-y-3">
          {messages.length === 0 && <p className="text-sm text-slate-500">ابدأ بسؤال عن الأهداف، الخدمات، الأدوات، أو المتطلبات.</p>}
          {messages.map((m, i) => (
            <div key={i} className={`max-w-[90%] rounded-xl px-4 py-3 ${m.role === "user" ? "ml-auto bg-slate-900 text-white" : "bg-slate-100 text-slate-900"}`}>
              <p className="whitespace-pre-wrap text-sm leading-7">{m.content}</p>
              {m.role === "assistant" && m.references && m.references.length > 0 && (
                <p className="mt-2 text-xs text-slate-500">المقاطع المستخدمة: {m.references.map((r) => `#${r.id}`).join("، ")}</p>
              )}
            </div>
          ))}
          {loading && <p className="text-sm text-slate-500">المساعد بيحضّر الرد...</p>}
        </div>
      </div>

      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="اكتب سؤالك هنا..."
          className="flex-1 rounded-xl border bg-white px-4 py-3 outline-none ring-slate-200 focus:ring"
        />
        <button onClick={() => sendMessage()} disabled={loading} className="rounded-xl bg-slate-900 px-5 py-3 text-white disabled:opacity-60">
          Send
        </button>
      </div>
    </div>
  );
}
