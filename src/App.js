import React, { useContext } from "react";
import { NotesContext } from "./NotesContext";
import Header from "./header";
import NoteInput from "./noteInput";
import Note from "./note";
import "./index.css";

function App() {
  const { notes } = useContext(NotesContext);

  return (
    <div className="bg-light d-flex flex-column" style={{ minHeight: "100vh" }}>
      <Header />
      <NoteInput />
      <div className="d-flex flex-wrap justify-content-center flex-grow-1">
        {notes.map((note) => (
          <Note key={note.id} {...note} />
        ))}
      </div>
      <footer className="text-center text-muted py-3 flex-shrink-0">
        Tanisha Khaneja Tutedude
      </footer>
    </div>
  );
};

export default App;


