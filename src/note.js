import React, { useContext } from 'react';
import { NotesContext } from './NotesContext';

function Note({ id, title, content }) {
	const { deleteNote } = useContext(NotesContext);

	return (
		<div className="card m-3 shadow-sm" style={{ width: '18rem' }}>
			<div className="card-body">
				<h5 className="card-title">{title}</h5>
				<p className="card-text">{content}</p>
				<button 
					className="btn btn-outline-warning btn-sm" 
					onClick={() => deleteNote(id)}
				>
					Delete
				</button>
			</div>
		</div>
	);
}

export default Note;


