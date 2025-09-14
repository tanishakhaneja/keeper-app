import React, { useState } from 'react';

const NoteInput = ({ onAddNote }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleAdd = () => {
    if (!title.trim() || !content.trim()) {
      alert("Please fill in both the title and content.");
      return;
    }
    onAddNote(title, content);
    setTitle('');
    setContent('');
  };

  return (
    <div className="container my-4">
      <div className="mb-3">
        <input 
          type="text" 
          placeholder="Title" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          className="form-control mb-2"
        />
        <textarea 
          placeholder="Take a note..." 
          value={content} 
          onChange={(e) => setContent(e.target.value)} 
          className="form-control mb-2"
          rows="3"
        />
        <button onClick={handleAdd} className="btn btn-warning">
          Add
        </button>
      </div>
    </div>
  );
};

export default NoteInput;
