import Header from "./components/Header";
import NotesList from "./components/NotesList";
import Filters from "./components/Filters";
import SearchComponent from "./components/SearchComponent";
import { useSelector } from "react-redux";
import { useEffect } from "react";

export default function App() {
  const notes = useSelector((state) => state.notes);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const activeCount = notes.list.filter(n => !n.deleted).length;

  return (
    <div className="min-h-screen" style={{background: 'radial-gradient(ellipse at top left, #1a0f2e 0%, #0f0f13 50%, #0a0f1a 100%)'}}>
      {/* subtle grid pattern */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }} />

      <div className="relative z-10 max-w-lg mx-auto px-4 py-10" style={{minHeight: '100vh'}}>
        {/* App title */}
        <div className="mb-8 text-center">
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)',
            borderRadius: '99px', padding: '4px 14px 4px 8px', marginBottom: '16px'
          }}>
            <span style={{fontSize: '18px'}}>📝</span>
            <span style={{fontSize: '12px', fontWeight: 500, color: '#c4b5fd', letterSpacing: '0.05em'}}>
              NOTES APP
            </span>
          </div>
          <div>
            <span style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: '13px', color: 'rgba(255,255,255,0.3)', fontStyle: 'italic'
            }}>
              {activeCount} {activeCount === 1 ? 'note' : 'notes'} saved
            </span>
          </div>
        </div>

        {/* Main panel */}
        <div style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '20px',
          padding: '24px',
          marginBottom: '16px',
          backdropFilter: 'blur(20px)'
        }}>
          <Header />
        </div>

        {/* Search + filters */}
        <div style={{
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '16px',
          padding: '16px',
          marginBottom: '16px'
        }}>
          <SearchComponent />
          <Filters />
        </div>

        {/* Notes list */}
        <div style={{
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '16px',
          padding: '16px',
          minHeight: '200px',
          maxHeight: '420px',
          overflowY: 'auto'
        }}>
          <NotesList />
        </div>
      </div>
    </div>
  );
}
