import { useDispatch, useSelector } from "react-redux";
import { clearNotes, deleteAllNotes } from "../store/slices/noteReducer";

export default function DeleteAndClearButton() {
  const notes = useSelector((state) => state.notes);
  const dispatch = useDispatch();

  const handleDeleteAllNote = () => dispatch(deleteAllNotes());
  const handleClearNotes = () => dispatch(clearNotes());

  return notes.filter === "deleted" ? (
    <button onClick={handleClearNotes} className="btn-danger">
      Clear Bin
    </button>
  ) : (
    <button onClick={handleDeleteAllNote} className="btn-danger">
      Delete All
    </button>
  );
}
