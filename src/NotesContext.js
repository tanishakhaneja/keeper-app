import React, { createContext, useState, useEffect } from 'react';

export const NotesContext = createContext();

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('myNotes');
      if (raw) setNotes(JSON.parse(raw));
    } catch (e) {
      setNotes([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('myNotes', JSON.stringify(notes));
  }, [notes]);

  const add = (title, content) => {
    const note = { id: Date.now(), title: title || 'Untitled', content: content || '' };
    setNotes(prev => [...prev, note]);
  };

  const remove = id => setNotes(prev => prev.filter(n => n.id !== id));

  return <NotesContext.Provider value={{ notes, add, remove }}>{children}</NotesContext.Provider>;
}
