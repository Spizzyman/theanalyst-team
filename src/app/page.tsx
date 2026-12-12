export default function Home() {
  return (
    <main id="main" className="mx-auto w-full max-w-3xl px-6 py-16">
      <p className="font-heading text-2xl font-bold text-navy">
        <span className="text-cyan">The</span>Analyst Team
      </p>
      <h1 className="mt-10 font-heading text-4xl font-bold text-navy">
        Typography and colour check
      </h1>
      <p className="mt-4 text-lg">
        Body text in Inter, set in slate on white. This page is temporary and
        will be replaced by the real homepage.
      </p>
      <ul className="mt-8 grid grid-cols-5 gap-2 text-xs">
        <li className="h-16 bg-navy p-2 text-white">navy</li>
        <li className="h-16 bg-cyan p-2 text-navy">cyan</li>
        <li className="h-16 bg-ice p-2">ice</li>
        <li className="h-16 bg-slate p-2 text-white">slate</li>
        <li className="h-16 bg-muted p-2 text-white">muted</li>
      </ul>
    </main>
  );
}
