
import { useState, useEffect } from "react";
import { Pencil, Trash2, Search, BookOpen } from "lucide-react";
import "./Journal.css";

function Journal() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [entries, setEntries] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("mindos-journal")
      ) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "mindos-journal",
      JSON.stringify(entries)
    );
  }, [entries]);

  function handleSave() {
    if (!title.trim() || !content.trim()) {
      alert("Please enter a title and your thoughts.");
      return;
    }

    if (editingId !== null) {
      setEntries((prev) =>
        prev.map((entry) =>
          entry.id === editingId
            ? {
                ...entry,
                title: title.trim(),
                content: content.trim()
              }
            : entry
        )
      );
    } else {
      const newEntry = {
        id: crypto.randomUUID(),
        title: title.trim(),
        content: content.trim(),
        date: new Date().toISOString()
      };

      setEntries((prev) => [newEntry, ...prev]);
    }

    resetForm();
  }

  function resetForm() {
    setTitle("");
    setContent("");
    setEditingId(null);
  }

  function handleEdit(entry) {
    setTitle(entry.title);
    setContent(entry.content);
    setEditingId(entry.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this entry?"
    );

    if (!confirmed) return;

    setEntries((prev) =>
      prev.filter((entry) => entry.id !== id)
    );

    if (editingId === id) {
      resetForm();
    }
  }

  const filteredEntries = entries.filter((entry) => {
    const query = search.toLowerCase().trim();

    return (
      entry.title.toLowerCase().includes(query) ||
      entry.content.toLowerCase().includes(query)
    );
  });

  return (
    <div className="journal-page">
      <h1>My Journal 📖</h1>

      <p>
        A space for your thoughts, feelings and reflections.
      </p>

      <div className="journal-form">
        <h2>
          {editingId !== null
            ? "Edit Journal Entry"
            : "Write a New Entry"}
        </h2>

        <label htmlFor="journal-title">Title</label>

        <input
          id="journal-title"
          type="text"
          placeholder="Give your thoughts a title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label htmlFor="journal-content">
          Your thoughts
        </label>

        <textarea
          id="journal-content"
          placeholder="What's on your mind today?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <div className="journal-form-actions">
          <button
            className="journal-save-btn"
            onClick={handleSave}
          >
            {editingId !== null
              ? "Update Entry"
              : "Save Journal Entry"}
          </button>

          {editingId !== null && (
            <button
              className="journal-cancel-btn"
              onClick={resetForm}
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      <div className="journal-heading">
        <h2>Previous Entries</h2>
        <p>{entries.length} entries</p>
      </div>

      <div className="journal-search">
        <Search size={20} />

        <input
          type="text"
          placeholder="Search your journal..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredEntries.length === 0 ? (
        <div className="journal-empty">
          <BookOpen size={40} />

          <p>
            {entries.length === 0
              ? "Your journal is empty. Start writing today."
              : "No matching journal entries found."}
          </p>
        </div>
      ) : (
        filteredEntries.map((entry) => (
          <div
            className="journal-entry"
            key={entry.id}
          >
            <div className="journal-entry-header">
              <h3>{entry.title}</h3>

              <div className="journal-entry-actions">
                <button
                  className="journal-edit-btn"
                  onClick={() => handleEdit(entry)}
                  aria-label="Edit entry"
                >
                  <Pencil size={18} />
                </button>

                <button
                  className="journal-delete-btn"
                  onClick={() => handleDelete(entry.id)}
                  aria-label="Delete entry"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>

            <small>
              {new Date(entry.date).toLocaleDateString(
                "en-IN",
                {
                  day: "numeric",
                  month: "long",
                  year: "numeric"
                }
              )}
            </small>

            <p>{entry.content}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Journal;
