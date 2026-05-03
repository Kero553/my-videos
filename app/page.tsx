import Link from "next/link";

export default function HomePage() {
  return (
    <section className="rounded-2xl bg-white p-10 shadow-sm">
      <h1 className="text-4xl font-bold tracking-tight">Build With AI</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-700">
        مبادرة أكاديمية بتركّز على تمكين الطلبة بمصادر Google Cloud وAI علشان مشاريع التخرج تبقى أقوى وأقرب لسوق العمل.
      </p>
      <p className="mt-2 max-w-2xl text-slate-600">
        اسأل المساعد الذكي عن الأهداف، الخدمات، الأدوات، المتطلبات، والدعم الفني—بإجابات دقيقة ومنظمة.
      </p>
      <Link href="/assistant" className="mt-8 inline-flex rounded-xl bg-slate-900 px-6 py-3 font-medium text-white hover:bg-slate-700">
        Ask the AI Assistant
      </Link>
    </section>
  );
}
