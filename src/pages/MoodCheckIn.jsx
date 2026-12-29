
import { useState, useEffect } from "react";
import "./MoodCheckIn.css";

function MoodCheckIn() {
  const moods = [
    { name: "Happy", emoji: "😊" },
    { name: "Sad", emoji: "😔" },
    { name: "Anxious", emoji: "😰" },
    { name: "Angry", emoji: "😠" },
    { name: "Lonely", emoji: "😞" },
    { name: "Calm", emoji: "😌" }
  ];

  const [mood, setMood] = useState("");
  const [intensity, setIntensity] = useState(0);
  const [thought, setThought] = useState("");

  const [checkIns, setCheckIns] = useState(() => {
    try {
      const saved = localStorage.getItem("mindos-checkins");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "mindos-checkins",
      JSON.stringify(checkIns)
    );
  }, [checkIns]);

  function handleSubmit() {
    if (!mood) {
      alert("Please select a mood.");
      return;
    }

    if (intensity === 0) {
      alert("Please select the intensity.");
      return;
    }

    if (thought.trim() === "") {
      alert("Please write your thoughts.");
      return;
    }

    const checkIn = {
      id: crypto.randomUUID(),
      mood,
      intensity,
      thought: thought.trim(),
      date: new Date().toISOString()
    };

    setCheckIns((prev) => [checkIn, ...prev]);

    setMood("");
    setIntensity(0);
    setThought("");
  }

  function deleteCheckIn(id) {
    setCheckIns((prev) =>
      prev.filter((item) => item.id !== id)
    );
  }

  return (
    <div className="mood-page">
      <h1>Mood Check-In</h1>
      <p>Take a moment to understand how you feel.</p>

      <div className="checkin-card">
        <h3>How are you feeling today?</h3>

        <div className="mood-options">
          {moods.map((item) => (
            <button
              key={item.name}
              className={
                mood === item.name
                  ? "mood-btn selected"
                  : "mood-btn"
              }
              onClick={() => setMood(item.name)}
            >
              <span>{item.emoji}</span>
              {item.name}
            </button>
          ))}
        </div>

        <h3>How intense is this emotion?</h3>

        <div className="intensity-options">
          {[1, 2, 3, 4, 5].map((level) => (
            <button
              key={level}
              className={
                intensity === level
                  ? "intensity-btn selected"
                  : "intensity-btn"
              }
              onClick={() => setIntensity(level)}
            >
              {level}
            </button>
          ))}
        </div>

        <h3>What's on your mind?</h3>

        <textarea
          value={thought}
          onChange={(e) => setThought(e.target.value)}
          placeholder="Write your thoughts here..."
        />

        <button
          className="submit-btn"
          onClick={handleSubmit}
        >
          Save Check-In
        </button>
      </div>

      <h2>Mood History</h2>

      {checkIns.length === 0 ? (
        <p>No check-ins yet.</p>
      ) : (
        checkIns.map((item) => (
          <div className="history-card" key={item.id}>
            <h3>{item.mood}</h3>

            <p>Intensity: {item.intensity}/5</p>
            <p>{item.thought}</p>

            <small>
              {new Date(item.date).toLocaleString()}
            </small>

            <button
              className="delete-btn"
              onClick={() => deleteCheckIn(item.id)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default MoodCheckIn;
