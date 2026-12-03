/* Blueprint label for a section, shown while "Labels" is on. */
export function Tag({ id, name, note }: { id: string; name: string; note?: string }) {
  return (
    <span className="tag" aria-hidden="true">
      <span className="tag__id">{id}</span>
      <span className="tag__name">{name}</span>
      {note ? <span className="tag__note">{note}</span> : null}
    </span>
  );
}
