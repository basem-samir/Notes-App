import { useState } from "react";
import { useDispatch } from "react-redux";
import { search } from "../store/slices/noteReducer";

export default function SearchComponent() {
  const [searchQuery, setSearchQuery] = useState("");
  const dispatch = useDispatch();

  const handleSearch = (searchText) => {
    dispatch(search(searchText));
  };

  return (
    <div style={{position: 'relative', marginBottom: '12px'}}>
      <span style={{
        position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)',
        color: 'rgba(255,255,255,0.25)', fontSize: '14px', pointerEvents: 'none'
      }}>🔍</span>
      <input
        type="text"
        placeholder="Search notes…"
        className="input-base"
        style={{paddingLeft: '36px'}}
        onChange={(e) => {
          setSearchQuery(e.target.value);
          handleSearch(e.target.value);
        }}
        value={searchQuery}
      />
    </div>
  );
}
