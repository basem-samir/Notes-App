import { editNote } from "../store/slices/noteReducer";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";

export default function EditNote({ note, id, setIsEditing }) {
  const [newValue, setNewValue] = useState(note.text || "");
  const [newCategory, setNewCategory] = useState(note.cat || "");
  const notes = useSelector((state) => state.notes);
  const dispatch = useDispatch();

  const updateNote = () => {
    setIsEditing(false);
    if (newValue.trim().length > 0) {
      dispatch(editNote({ id, newValue, newCategory }));
    }
  };

  const cancelUpdate = () => {
    setNewValue(note.text);
    setIsEditing(false);
  };

  return (
    <div style={{
      background: 'rgba(139,92,246,0.06)',
      border: '1px solid rgba(139,92,246,0.2)',
      borderRadius: '10px',
      padding: '12px',
      marginBottom: '12px',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }}>
      <input
        className="input-base"
        onChange={(e) => setNewValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") updateNote();
          else if (e.key === "Escape") cancelUpdate();
        }}
        type="text"
        placeholder="Edit note…"
        value={newValue}
        style={{fontSize: '14px'}}
      />
      <div style={{display: 'flex', gap: '8px'}}>
        <select
          onChange={(e) => setNewCategory(e.target.value)}
          className="select-base"
          value={newCategory}
          style={{flex: 1}}
        >
          <option value="">No category</option>
          {notes.categories.map((el) => (
            <option key={el} value={el}>{el}</option>
          ))}
        </select>
        <button
          onClick={updateNote}
          style={{
            background: 'rgba(139,92,246,0.25)', color: '#c4b5fd',
            border: '1px solid rgba(139,92,246,0.35)', borderRadius: '8px',
            padding: '0 14px', fontSize: '13px', fontWeight: 500,
            cursor: 'pointer', fontFamily: 'Inter, sans-serif'
          }}
        >Save</button>
        <button
          onClick={cancelUpdate}
          style={{
            background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.4)',
            border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px',
            padding: '0 14px', fontSize: '13px', fontWeight: 500,
            cursor: 'pointer', fontFamily: 'Inter, sans-serif'
          }}
        >Cancel</button>
      </div>
    </div>
  );
}
