import React, { useState } from 'react';

function NoteInput({ onAddNote }) {
	const [title, setTitle] = useState("");
	const [content, setContent] = useState("");

	function handleAdd() {
		if (!title.trim() || !content.trim()) {
			alert("Please enter both a title and some content.");
			return;
		}
		onAddNote(title, content);
		setTitle("");
		setContent("");
	}

	return (
		<div style={{ maxWidth: 400, margin: "2rem auto" }}>
			<input
				type="text"
				placeholder="Title"
				value={title}
				onChange={e => setTitle(e.target.value)}
				style={{ width: "100%", marginBottom: 8, padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
			/>
			<textarea
				placeholder="Take a note..."
				value={content}
				onChange={e => setContent(e.target.value)}
				rows={3}
				style={{ width: "100%", marginBottom: 8, padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
			/>
			<button
				onClick={handleAdd}
				style={{ width: "100%", padding: 10, background: "#ffc107", border: "none", borderRadius: 4, fontWeight: "bold" }}
			>
				Add Note
			</button>
		</div>
	);
}

export default NoteInput;
