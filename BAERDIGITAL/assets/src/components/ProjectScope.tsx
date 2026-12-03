export default function ProjectScope({ items, value }: { items: string[]; value?: string }) {
  return (
    <div className="project-scope">
      <h3>What we did</h3>
      <ul>
        {items.map(item => <li key={item}>{item}</li>)}
      </ul>
      {value && (
        <div className="project-value">
          <h3>Why it mattered</h3>
          <p>{value}</p>
        </div>
      )}
    </div>
  );
}
