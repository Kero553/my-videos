export default function ContactPage() {
  return (
    <section className="rounded-2xl bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-bold">Contact</h1>
      <form className="mt-4 grid max-w-xl gap-3">
        <input className="rounded-lg border px-3 py-2" placeholder="Name" />
        <input className="rounded-lg border px-3 py-2" placeholder="Email" type="email" />
        <textarea className="rounded-lg border px-3 py-2" placeholder="Message" rows={4} />
        <button type="button" className="w-fit rounded-lg bg-slate-900 px-4 py-2 text-white">Send</button>
      </form>
    </section>
  );
}
