// The one page layout: a heading in the left column, its content in the right.
// On narrow screens they stack.

export default function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="split" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <div className="split-body">{children}</div>
    </section>
  );
}
