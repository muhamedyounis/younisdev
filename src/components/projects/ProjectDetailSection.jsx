function ProjectDetailSection({ title, paragraphs, items }) {
  if (!paragraphs?.length && !items?.length) return null;

  return (
    <section className="detail-section single" aria-label={title}>
      <h2>{title}</h2>
      {paragraphs?.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      {items?.length > 0 && (
        <ul className="detail-list">
          {items.map(item => <li key={item}>{item}</li>)}
        </ul>
      )}
    </section>
  );
}

export default ProjectDetailSection;
