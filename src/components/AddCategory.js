import { useDispatch } from "react-redux";
import { addcategory } from "../store/slices/noteReducer";
import { useRef, useState } from "react";

export default function AddCategory() {
  const [isAddingCat, setIsAddingCat] = useState(false);
  const categoryName = useRef();
  const dispatch = useDispatch();

  const handleAddCategory = (catName) => {
    if (catName && catName.trim()) {
      dispatch(addcategory(catName.trim()));
      setIsAddingCat(false);
    }
  };

  return (
    <div>
      {!isAddingCat ? (
        <button
          onClick={() => setIsAddingCat(true)}
          className="btn-ghost"
          style={{width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'}}
        >
          <span style={{fontSize: '16px', lineHeight: 1}}>＋</span>
          <span>Add Category</span>
        </button>
      ) : (
        <div style={{display: 'flex', gap: '8px', alignItems: 'center'}}>
          <input
            ref={categoryName}
            type="text"
            placeholder="Category name…"
            className="input-base"
            autoFocus
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAddCategory(e.target.value);
              else if (e.key === "Escape") setIsAddingCat(false);
            }}
          />
          <button
            className="icon-btn"
            style={{background: 'rgba(139,92,246,0.2)', color: '#c4b5fd', width: '36px', height: '36px', borderRadius: '10px', flexShrink: 0}}
            onClick={() => handleAddCategory(categoryName.current?.value)}
          >✓</button>
          <button
            className="icon-btn"
            style={{background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.4)', width: '36px', height: '36px', borderRadius: '10px', flexShrink: 0}}
            onClick={() => setIsAddingCat(false)}
          >✕</button>
        </div>
      )}
    </div>
  );
}
