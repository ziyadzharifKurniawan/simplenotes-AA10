import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState('');

  const API = 'https://simplenotes-aa-10.vercel.app/';

  const fetchNotes = async () => {
    const res = await axios.get(API);
    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async () => {
    if (!text) return;

    await axios.post(API, { text });

    setText('');
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchNotes();
  };

  return (
    <div className="container">
      <h1>Notes App</h1>

      <div className="input-group">
        <input
          type="text"
          placeholder="Enter note..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button onClick={addNote}>
          Add
        </button>
      </div>

      {notes.map((note) => (
        <div key={note._id} className="note">
          <p>{note.text}</p>

          <button onClick={() => deleteNote(note._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;