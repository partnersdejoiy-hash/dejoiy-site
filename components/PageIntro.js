// eyebrow is accepted for older callers but no longer shown: the heading carries the page.
export default function PageIntro({ title, description, children }) {
  return (
    <section className="page-intro">
      <div className="section-wrap relative">
        <h1>{title}</h1>
        {description && <p>{description}</p>}
        {children}
      </div>
    </section>
  );
}
