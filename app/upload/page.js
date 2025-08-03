'use client';
import { useState, useEffect } from 'react';
import styles from '../../styles/upload.module.css';

export default function Upload() {
  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const storedNotes = JSON.parse(localStorage.getItem('uploadedNotes')) || [];
    setNotes(storedNotes);
  }, []);

  const handleUpload = (e) => {
    e.preventDefault();
    if (!title || !file) {
      alert('Please provide a title and select a file.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const newNote = {
        id: Date.now(),
        title,
        fileName: file.name,
        fileData: reader.result,
      };

      const updatedNotes = [...notes, newNote];
      setNotes(updatedNotes);
      localStorage.setItem('uploadedNotes', JSON.stringify(updatedNotes));
      setTitle('');
      setFile(null);
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Upload Your Notes</h2>
      <form className={styles.form} onSubmit={handleUpload}>
        <input
          type="text"
          placeholder="Enter note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={styles.input}
        />
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className={styles.fileInput}
        />
        <button type="submit" className={styles.button}>
          Upload Note
        </button>
      </form>

      <div className={styles.notesSection}>
        <h3>Uploaded Notes</h3>
        {notes.length === 0 ? (
          <p>No notes uploaded yet.</p>
        ) : (
          <div className={styles.grid}>
            {notes.map((note) => (
              <div key={note.id} className={styles.card}>
                <h4>{note.title}</h4>
                <p>{note.fileName}</p>
                <a href={note.fileData} download={note.fileName} className={styles.downloadLink}>
                  Download
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
