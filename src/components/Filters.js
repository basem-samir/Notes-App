import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteCategory, filterNotes } from "../store/slices/noteReducer";

export default function Filters() {
  const notes = useSelector((state) => state.notes);
  const dispatch = useDispatch();
  const [, setFilters] = useState("all");

  const filterList = (filter) => {
    dispatch(filterNotes(filter));
  };

  const handleDeleteCategory = (category) => {
    dispatch(deleteCategory(category));
  };

  return (
    <div style={{display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center'}}>
      <button
        className={`chip ${notes.filter === "all" ? "active" : ""}`}
        onClick={() => { setFilters("all"); filterList("all"); }}
      >
        All
      </button>

      {notes.categories.map((el) => (
        <div key={el} style={{position: 'relative', display: 'inline-flex', alignItems: 'center'}}>
          <button
            className={`chip ${notes.filter === el ? "active" : ""}`}
            onClick={() => { setFilters({ el }); filterList(el); }}
            style={{paddingRight: '24px'}}
          >
            {el}
          </button>
          <span
            title="Delete category"
            onClick={() => handleDeleteCategory(el)}
            style={{
              position: 'absolute', right: '6px',
              color: 'rgba(255,255,255,0.25)', fontSize: '10px', cursor: 'pointer',
              transition: 'color 0.15s', lineHeight: 1
            }}
            onMouseEnter={e => e.target.style.color = '#f87171'}
            onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.25)'}
          >✕</span>
        </div>
      ))}

      <button
        className={`chip ${notes.filter === "deleted" ? "active-danger" : ""}`}
        onClick={() => { setFilters("deleted"); filterList("deleted"); }}
      >
        🗑 Bin
      </button>
    </div>
  );
}
