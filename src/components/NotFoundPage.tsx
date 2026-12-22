export function NotFoundPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFF] px-6 py-24 text-center text-[#101C46]">
      <p className="text-sm font-semibold tracking-[0.14em] text-[#4361EE] uppercase">
        404
      </p>
      <h1 className="mt-3 font-display text-4xl font-extrabold">Page Not Found</h1>
      <p className="mt-4 text-slate-600">
        The requested page does not exist or is not published.
      </p>
      <a
        href="/"
        className="mt-7 inline-flex rounded-lg bg-[#101C46] px-5 py-3 text-sm font-bold text-white"
      >
        Return to AdmitEase
      </a>
    </main>
  );
}
