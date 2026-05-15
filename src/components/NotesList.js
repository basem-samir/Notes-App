import { useSelector } from "react-redux";
import NoteComponent from "./NoteComponent";

export default function NotesList() {
  const notes = useSelector((state) => state.notes);

  const listOfNotes = notes.list.filter((el) => {
    if (notes.filter === "deleted") return el.deleted;
    else return !el.deleted;
  });

  let filterdNotes = listOfNotes.filter((el) => {
    switch (notes.filter) {
      case "all": return true;
      case "deleted": return el.deleted;
      case notes.filter: return el.cat === notes.filter;
      default: return true;
    }
  });

  if (notes.searchQuery.trim().length > 0) {
    filterdNotes = filterdNotes.filter((note) =>
      note.text.toLowerCase().startsWith(notes.searchQuery.toLowerCase())
    );
  }

  filterdNotes = filterdNotes.sort((a, b) => (b.pinned === true) - (a.pinned === true));

  if (filterdNotes.length === 0) {
    return (
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        height: '150px', gap: '10px'
      }}>
        <span style={{fontSize: '32px', opacity: 0.3}}>
          {notes.filter === 'deleted' ? '🗑' : notes.searchQuery ? '🔍' : '📝'}
        </span>
        <p style={{fontSize: '13px', color: 'rgba(255,255,255,0.25)', textAlign: 'center'}}>
          {notes.filter === 'deleted'
            ? 'Recycle bin is empty'
            : notes.searchQuery
            ? 'No notes match your search'
            : 'No notes yet — add one above!'}
        </p>
      </div>
    );
  }

  return (
    <div>
      {filterdNotes.map((note) => (
        <NoteComponent
          key={note.id}
          id={note.id}
          title={note.text}
          createdAt={note.createdAt}
          category={note.cat}
          deleted={note.deleted}
          pinned={note.pinned}
          note={note}
        />
      ))}
    </div>
  );
}
