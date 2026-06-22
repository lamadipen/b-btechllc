export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <section className="section bg-white">
      <article className="container max-w-3xl">
        <p className="eyebrow">Legal</p>
        <h1 className="display mt-5">{title}</h1>
        <p className="mt-5 text-sm text-muted">
          Last updated: {updated} · Draft for owner and legal review before
          launch.
        </p>
        <div className="mt-12 space-y-9 text-slate-700 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-navy [&_p]:mt-3 [&_p]:leading-7 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
          {children}
        </div>
      </article>
    </section>
  );
}
