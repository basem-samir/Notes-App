import { useDispatch } from "react-redux";
import {
  deleteNote, permanentDeleteNote, pinnedNote, restoreNote,
} from "../store/slices/noteReducer";
import { useState } from "react";
import EditNote from "./EditNote";

const catColors = {
  traveling: { bg: 'rgba(251,191,36,0.12)', color: '#fbbf24' },
  personal:  { bg: 'rgba(167,139,250,0.12)', color: '#a78bfa' },
  living:    { bg: 'rgba(52,211,153,0.12)',  color: '#34d399' },
  home:      { bg: 'rgba(96,165,250,0.12)',  color: '#60a5fa' },
  work:      { bg: 'rgba(251,113,133,0.12)', color: '#fb7185' },
  sports:    { bg: 'rgba(251,146,60,0.12)',  color: '#fb923c' },
  foods:     { bg: 'rgba(74,222,128,0.12)',  color: '#4ade80' },
  education: { bg: 'rgba(129,140,248,0.12)', color: '#818cf8' },
};

export default function NoteComponent({ note }) {
  const [isEditing, setIsEditing] = useState(false);
  const dispatch = useDispatch();

  const handleDelete = () => dispatch(deleteNote(note.id));
  const handlePermanentDelete = () => dispatch(permanentDeleteNote(note.id));
  const handleRestore = () => dispatch(restoreNote(note.id));
  const handlePinned = () => dispatch(pinnedNote(note.id));

  const catStyle = catColors[note.cat] || { bg: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.4)' };

  return (
    <div className={`note-card ${note.pinned ? 'pinned' : ''} ${note.deleted ? 'deleted' : ''}`}
      style={{marginBottom: '10px'}}>

      {/* Pin indicator */}
      {note.pinned && !note.deleted && (
        <div style={{
          position: 'absolute', top: '10px', right: '10px',
          fontSize: '12px', opacity: 0.7
        }}>📌</div>
      )}

      {/* Edit form */}
      {isEditing && <EditNote note={note} id={note.id} setIsEditing={setIsEditing} />}

      {/* Note body */}
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px'}}>
        <p
          onClick={!note.deleted ? handlePinned : undefined}
          style={{
            flex: 1,
            fontSize: '14px',
            color: note.deleted ? 'rgba(255,255,255,0.4)' : '#e8e6e1',
            cursor: note.deleted ? 'default' : 'pointer',
            lineHeight: 1.6,
            wordBreak: 'break-word',
            maxWidth: 'calc(100% - 70px)',
            textDecoration: note.deleted ? 'line-through' : 'none',
          }}
          title={!note.deleted ? (note.pinned ? 'Unpin' : 'Pin note') : ''}
        >
          {note.text}
        </p>

        {/* Action buttons */}
        <div style={{display: 'flex', gap: '4px', flexShrink: 0}}>
          {note.deleted ? (
            <>
              <button
                className="icon-btn"
                onClick={handleRestore}
                title="Restore"
                style={{background: 'rgba(96,165,250,0.12)', color: '#60a5fa'}}
              >↩</button>
              <button
                className="icon-btn"
                onClick={handlePermanentDelete}
                title="Delete permanently"
                style={{background: 'rgba(239,68,68,0.12)', color: '#f87171'}}
              >✕</button>
            </>
          ) : !isEditing ? (
            <>
              <button
                className="icon-btn"
                onClick={() => setIsEditing(true)}
                title="Edit"
                style={{background: 'rgba(139,92,246,0.12)', color: '#c4b5fd'}}
              >✎</button>
              <button
                className="icon-btn"
                onClick={handleDelete}
                title="Delete"
                style={{background: 'rgba(239,68,68,0.1)', color: '#f87171'}}
              >🗑</button>
            </>
          ) : null}
        </div>
      </div>

      {/* Footer */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginTop: '10px', paddingTop: '10px',
        borderTop: '1px solid rgba(255,255,255,0.05)'
      }}>
        {note.cat ? (
          <span style={{
            fontSize: '11px', fontWeight: 500,
            padding: '2px 9px', borderRadius: '99px',
            background: catStyle.bg, color: catStyle.color,
            letterSpacing: '0.03em'
          }}>{note.cat}</span>
        ) : <span />}
        <span style={{fontSize: '11px', color: 'rgba(255,255,255,0.2)', fontVariantNumeric: 'tabular-nums'}}>
          {note.createdAt}
        </span>
      </div>
    </div>
  );
}
