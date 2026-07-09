type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  principles?: string[];
};

export function PageHeader({
  eyebrow,
  title,
  description,
  principles,
}: PageHeaderProps) {
  return (
    <header className="page-header">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="page-header__lead">{description}</p>
      {principles ? (
        <div className="principle-strip" aria-label={`${title} principles`}>
          {principles.map((principle) => (
            <span key={principle}>{principle}</span>
          ))}
        </div>
      ) : null}
    </header>
  );
}
