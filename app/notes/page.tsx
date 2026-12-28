
"use client";

import { useState } from "react";

export default function Notes() {

  const [note, setNote] = useState("");
  const [notes, setNotes] = useState<string[]>([]);

  function addNote() {

    if (note.trim() === "") {
      return;
    }

    setNotes([...notes, note]);
    setNote("");
  }

  function deleteNote(index: number) {

    const updatedNotes = notes.filter(
      (_, i) => i !== index
    );

    setNotes(updatedNotes);
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold text-gray-900 text-center mb-6">
          My Notes
        </h1>

        <div className="flex gap-3 mb-6">

          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Write your note here..."
            className="flex-1 border border-gray-300 rounded-lg p-3 text-gray-900 outline-none focus:border-blue-500"
          />

          <button
            onClick={addNote}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 rounded-lg font-semibold"
          >
            Add Note
          </button>

        </div>

        <div className="space-y-3">

          {notes.map((item, index) => (

            <div
              key={index}
              className="flex justify-between items-center bg-gray-100 p-4 rounded-lg"
            >

              <p className="text-gray-800 break-all">
                {item}
              </p>

              <button
                onClick={() => deleteNote(index)}
                className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg ml-3"
              >
                Delete
              </button>

            </div>

          ))}

          {notes.length === 0 && (
            <p className="text-center text-gray-500">
              No notes added yet.
            </p>
          )}

        </div>

      </div>

    </div>
  );
}
