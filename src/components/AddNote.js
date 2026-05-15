import { useDispatch, useSelector } from "react-redux";
import { addNote } from "../store/slices/noteReducer";
import { useState } from "react";
import DeleteAndClearButton from "./DeleteAndClearButton";

export default function AddNote() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const notes = useSelector((state) => state.notes);
  const dispatch = useDispatch();

  const handleAddNote = () => {
    if (title.trim().length > 0) {
      dispatch(addNote({
        id: Date.now(),
        text: title,
        createdAt: new Date().toLocaleString(),
        deleted: false,
        cat: category,
        pinned: false,
      }));
      setTitle("");
      setCategory("");
    }
  };

  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
      <label style={{fontSize: '11px', fontWeight: 600, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase'}}>
        New Note
      </label>
      <div style={{display: 'flex', gap: '8px'}}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAddNote()}
          className="input-base"
          type="text"
          placeholder="What's on your mind?"
          autoFocus
          style={{flex: 1}}
        />
        <select
          onChange={(e) => setCategory(e.target.value)}
          value={category}
          className="select-base"
          style={{minWidth: '130px'}}
        >
          <option value="">Category</option>
          {notes.categories.map((el) => (
            <option key={el} value={el}>{el}</option>
          ))}
        </select>
      </div>
      <div style={{display: 'flex', gap: '8px'}}>
        <button onClick={handleAddNote} className="btn-primary" style={{flex: 1}}>
          + Add Note
        </button>
        <DeleteAndClearButton />
      </div>
    </div>
  );
}
