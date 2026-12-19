
export default function Header() {
  return (
    <header className="border-b-4 border-amber-400 bg-[#10264b] text-white shadow-lg print:bg-[#10264b]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-6 sm:flex-row">

        <div className="text-center sm:text-left">
          <p className="mb-1 text-xs font-bold uppercase tracking-[3px] text-amber-300">
            Excellence in Education
          </p>

          <h1 className="text-xl font-extrabold sm:text-2xl">
            Madinatul Uloom High School
          </h1>

          <p className="mt-1 text-sm text-blue-100">
            10th Class Set-2 Examination 2026
          </p>
        </div>

        <div className="rounded-lg border border-amber-300/50 bg-white/10 px-5 py-3 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-200">
            Result Portal
          </p>
          <p className="mt-1 text-xs text-blue-100">
            Academic Session 2026
          </p>
        </div>

      </div>
    </header>
  );
}
