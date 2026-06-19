import { useState, useEffect } from "react";
import axios from "axios";

function MyNotes() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [notes, setNotes] = useState([]);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
const [reminderDate, setReminderDate] =
  useState(""); 
  const fetchNotes = async () => {
    try {
      const user = JSON.parse(
        localStorage.getItem("user")
      );

      const res = await axios.get(
        `http://localhost:5000/api/notes/${user.email}`
      );

      setNotes(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleAddNote = async () => {
    if (
      !title.trim() ||
      !content.trim() ||
      !category.trim()
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      const user = JSON.parse(
        localStorage.getItem("user")
      );

      if (editId) {
        await axios.put(
          `http://localhost:5000/api/notes/${editId}`,
          {
            title,
            description: content,
            category,
          }
        );

        alert("Note Updated Successfully");
        setEditId(null);
      } else {
        await axios.post(
          "http://localhost:5000/api/notes",
         {
  title,
  description: content,
  category,
  reminderDate,
  userEmail: user.email,
}
        );

        alert("Note Added Successfully");
      }

     setTitle("");
setContent("");
setCategory("");
setReminderDate("");

      fetchNotes();
    } catch (error) {
      alert("Operation Failed");
    }
  };

  const handlePin = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/notes/pin/${id}`
      );

      fetchNotes();
    } catch (error) {
      alert("Failed to update pin");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/notes/${id}`
      );

      fetchNotes();
    } catch (error) {
      alert("Failed to delete note");
    }
  };

  const handleEdit = (note) => {
    setTitle(note.title);
    setContent(note.description);
    setCategory(note.category || "");
    setEditId(note._id);
  };

  return (
    <div className="dashboard-content">
      <h2>My Notes</h2>

      <div className="note-form">
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Enter Note Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Category (Java, React, DBMS...)"
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        />
<input
  type="date"
  className="form-control mb-3"
  value={reminderDate}
  onChange={(e) =>
    setReminderDate(e.target.value)
  }
/>
        <textarea
          className="form-control mb-3"
          rows="5"
          placeholder="Write your note..."
          value={content}
          onChange={(e) =>
            setContent(e.target.value)
          }
        />

        <button
          className="btn btn-primary"
          onClick={handleAddNote}
        >
          {editId
            ? "Update Note"
            : "Add Note"}
        </button>
      </div>

      <input
        type="text"
        className="form-control mt-4 mb-3"
        placeholder="Search Notes..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <div className="mt-4">
        {notes.length === 0 ? (
          <div className="note-card">
            <h4>No Notes Available</h4>
          </div>
        ) : (
          notes
            .filter(
              (note) =>
                note.title
                  .toLowerCase()
                  .includes(
                    search.toLowerCase()
                  ) ||
                (note.category || "")
                  .toLowerCase()
                  .includes(
                    search.toLowerCase()
                  )
            )
            .map((note) => (
              <div
                key={note._id}
                className="note-card"
              >
                <h4>
                  {note.title}
                  {note.pinned && " 📌"}
                </h4>

                <h6>
                  Category:{" "}
                  {note.category || "General"}
                </h6>

                <p>{note.description}</p>

<p>
  <strong>Deadline:</strong>{" "}
  {note.reminderDate
    ? new Date(note.reminderDate).toLocaleDateString()
    : "No Deadline"}
</p>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
                    handleDelete(note._id)
                  }
                >
                  Delete
                </button>

                <button
                  className="btn btn-info btn-sm ms-2"
                  onClick={() =>
                    handlePin(note._id)
                  }
                >
                  {note.pinned
                    ? "📌 Pinned"
                    : "📍 Pin"}
                </button>

                <button
                  className="btn btn-warning btn-sm ms-2"
                  onClick={() =>
                    handleEdit(note)
                  }
                >
                  Edit
                </button>
              </div>
            ))
        )}
      </div>
    </div>
  );
}

export default MyNotes;