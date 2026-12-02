// Thin notice above the header: says openly that this is a portfolio demo.
export default function DemoBar() {
  return (
    <div className="bg-porcelain-deep px-4 py-1.5 text-center text-xs leading-snug text-ink-soft">
      Ukázkový web. Firma Kořínek Renovace je smyšlená.{" "}
      <a
        href="https://michalsegec.vercel.app"
        className="font-medium text-ink underline underline-offset-2"
      >
        Kdo ho postavil
      </a>
    </div>
  );
}
