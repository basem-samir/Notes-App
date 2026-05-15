import AddCategory from "./AddCategory";
import AddNote from "./AddNote";

export default function Header() {
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
      <AddNote />
      <div style={{height: '1px', background: 'rgba(255,255,255,0.06)'}} />
      <AddCategory />
    </div>
  );
}
