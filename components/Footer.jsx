
export default function Footer() {
  return (
    <footer className="mt-10 border-t-2 border-[#d6b56d] bg-[#10264b] px-4 py-4 text-center text-white print:bg-[#10264b]">

      <p className="text-[10px] text-blue-100">
        Examination Department · 2026
      </p>

      <div className="mt-3">
        <p className="text-xs font-semibold">
          Developed by
        </p>

        <a
          href="https://stackratechnologies.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-block text-sm font-extrabold tracking-wide text-[#e8ca88] hover:text-white hover:underline"
        >
          STACKRA TECHNOLOGIES
        </a>

        <p className="mt-1 text-[10px] text-blue-200">
          Software, Web and AI Solutions
        </p>
      </div>

      <div className="mx-auto my-3 h-px max-w-xs bg-amber-300/30" />

      <p className="text-xs text-blue-100">
        Founded by{" "}
        <a
          href="https://www.mohammedkhan.dev/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-[#e8ca88] hover:text-white hover:underline"
        >
          Mohammed Khan
        </a>
      </p>

      <p className="mt-2 text-[9px] text-blue-200">
        © 2026 STACKRA TECHNOLOGIES. All Rights Reserved.
      </p>

    </footer>
  );
}
