import React, { useState } from "react";
import Header from "./components/header";
import NoteInput from "./components/noteInput";
import Note from "./components/note";
import "./index.css";

const App = () => {
  const [notes, setNotes] = useState([]);

  const addNote = (title, content) => {
    setNotes([...notes, { id: Date.now(), title, content }]);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <div className="bg-light d-flex flex-column" style={{ minHeight: "100vh" }}>
      <Header />
      <NoteInput onAddNote={addNote} />
      <div className="d-flex flex-wrap justify-content-center flex-grow-1">
        {notes.map((note) => (
          <Note key={note.id} {...note} onDelete={deleteNote} />
        ))}
      </div>
      <footer className="text-center text-muted py-3 flex-shrink-0">
        Tanisha Khaneja Tutedude
      </footer>
    </div>
  );
};

export default App;