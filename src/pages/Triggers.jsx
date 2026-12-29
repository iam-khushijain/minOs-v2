
import { useState, useEffect } from "react";
import { Trash2, Activity } from "lucide-react";
import "./Triggers.css";

function Triggers() {
  const categories = [
    "Relationships",
    "Career",
    "Family",
    "Social Media",
    "Memories",
    "Health",
    "Other"
  ];

  const emotions = [
    "Sad",
    "Anxious",
    "Angry",
    "Lonely",
    "Overwhelmed",
    "Jealous",
    "Other"
  ];

  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [emotion, setEmotion] = useState("");
  const [intensity, setIntensity] = useState(0);

  const [triggers, setTriggers] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("mindos-triggers")
      ) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "mindos-triggers",
      JSON.stringify(triggers)
    );
  }, [triggers]);

  function handleSave() {
    if (
      !description.trim() ||
      !category ||
      !emotion ||
      intensity === 0
    ) {
      alert("Please complete all fields.");
      return;
    }

    const newTrigger = {
      id: crypto.randomUUID(),
      description: description.trim(),
      category,
      emotion,
      intensity,
      date: new Date().toISOString()
    };

    setTriggers((prev) => [newTrigger, ...prev]);

    setDescription("");
    setCategory("");
    setEmotion("");
    setIntensity(0);
  }

  function handleDelete(id) {
    if (!window.confirm("Delete this trigger?")) {
      return;
    }

    setTriggers((prev) =>
      prev.filter((item) => item.id !== id)
    );
  }

  const categoryCounts = {};

  triggers.forEach((item) => {
    categoryCounts[item.category] =
      (categoryCounts[item.category] || 0) + 1;
  });

  const patterns = Object.entries(categoryCounts)
    .sort((a, b) => b[1] - a[1]);

  return (
    <div className="triggers-page">
      <h1>Trigger Tracker</h1>

      <p>
        Recognize your triggers. Understand your
        emotional patterns.
      </p>

      <div className="trigger-form">
        <h2>Record a Trigger</h2>

        <label htmlFor="trigger-description">
          What triggered you?
        </label>

        <textarea
          id="trigger-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the situation..."
        />

        <label>Category</label>

        <div className="trigger-categories">
          {categories.map((item) => (
            <button
              key={item}
              className={
                category === item
                  ? "category-btn selected"
                  : "category-btn"
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <label htmlFor="trigger-emotion">
          How did it make you feel?
        </label>

        <select
          id="trigger-emotion"
          value={emotion}
          onChange={(e) => setEmotion(e.target.value)}
        >
          <option value="">Select an emotion</option>

          {emotions.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <label>Emotional intensity</label>

        <div className="trigger-intensity">
          {[1, 2, 3, 4, 5].map((level) => (
            <button
              key={level}
              className={
                intensity === level
                  ? "level-btn selected"
                  : "level-btn"
              }
              onClick={() => setIntensity(level)}
            >
              {level}
            </button>
          ))}
        </div>

        <button
          className="trigger-save-btn"
          onClick={handleSave}
        >
          Save Trigger
        </button>
      </div>

      <h2 className="trigger-section-title">
        Your Trigger Patterns
      </h2>

      <div className="trigger-patterns">
        {patterns.length === 0 ? (
          <p>No patterns recorded yet.</p>
        ) : (
          patterns.map(([name, count]) => (
            <div className="pattern-item" key={name}>
              <div className="pattern-header">
                <span>{name}</span>
                <span>{count} times</span>
              </div>

              <div className="pattern-track">
                <div
                  className="pattern-fill"
                  style={{
                    width:
                      `${(count / triggers.length) * 100}%`
                  }}
                />
              </div>
            </div>
          ))
        )}
      </div>

      <h2 className="trigger-section-title">
        Trigger History ({triggers.length})
      </h2>

      {triggers.length === 0 ? (
        <div className="trigger-empty">
          <Activity size={40} />
          <p>No triggers recorded yet.</p>
        </div>
      ) : (
        triggers.map((item) => (
          <div className="trigger-entry" key={item.id}>
            <div className="trigger-entry-header">
              <h3>{item.description}</h3>

              <button
                className="trigger-delete-btn"
                onClick={() => handleDelete(item.id)}
                aria-label="Delete trigger"
              >
                <Trash2 size={18} />
              </button>
            </div>

            <div className="trigger-tags">
              <span>{item.category}</span>
              <span>{item.emotion}</span>
              <span>Intensity: {item.intensity}/5</span>
            </div>

            <small>
              {new Date(item.date).toLocaleString()}
            </small>
          </div>
        ))
      )}
    </div>
  );
}

export default Triggers;
