
import { useState, useEffect } from "react";
import {
  Wind,
  Leaf,
  Heart,
  BookOpen,
  RefreshCw
} from "lucide-react";

import "./Recovery.css";

function Recovery() {
  const breathingPhases = [
    { name: "Breathe In", duration: 4 },
    { name: "Hold", duration: 2 },
    { name: "Breathe Out", duration: 6 }
  ];

  const groundingSteps = [
    "5 things you can see",
    "4 things you can touch",
    "3 things you can hear",
    "2 things you can smell",
    "1 thing you can taste"
  ];

  const affirmations = [
    "I can take things one day at a time.",
    "My feelings are valid.",
    "Healing does not have to be linear.",
    "I am allowed to rest.",
    "I can make progress at my own pace.",
    "My past does not define my future.",
    "I deserve kindness, including from myself.",
    "I do not need to have everything figured out."
  ];

  const prompts = [
    "What is one thing you can control today?",
    "What emotion are you experiencing right now?",
    "What would you say to a friend in your situation?",
    "What is one thing you are grateful for?",
    "What is something you need to let go of?",
    "What small action could make today easier?"
  ];

  const [isRunning, setIsRunning] = useState(false);
  const [phase, setPhase] = useState(0);
  const [seconds, setSeconds] = useState(4);
  const [cycles, setCycles] = useState(0);

  const [completedSteps, setCompletedSteps] =
    useState([]);

  const [affirmationIndex, setAffirmationIndex] =
    useState(0);

  const [promptIndex, setPromptIndex] = useState(0);
  const [reflection, setReflection] = useState("");

  // Breathing timer

  useEffect(() => {
    if (!isRunning) return;

    const timer = setTimeout(() => {
      if (seconds > 1) {
        setSeconds(seconds - 1);
      } else {
        const nextPhase = (phase + 1) % 3;

        const durations = [4, 2, 6];

        setPhase(nextPhase);
        setSeconds(durations[nextPhase]);

        if (nextPhase === 0) {
          setCycles((prev) => prev + 1);
        }
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [isRunning, seconds, phase]);

  function startBreathing() {
    setPhase(0);
    setSeconds(4);
    setCycles(0);
    setIsRunning(true);
  }

  function stopBreathing() {
    setIsRunning(false);
    setPhase(0);
    setSeconds(4);
  }

  // Grounding exercise

  function toggleStep(index) {
    setCompletedSteps((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  }

  // Affirmations

  function nextAffirmation() {
    setAffirmationIndex(
      (prev) => (prev + 1) % affirmations.length
    );
  }

  // Reflection prompts

  function nextPrompt() {
    if (
      reflection.trim() &&
      !window.confirm("Discard your current reflection?")
    ) {
      return;
    }

    setPromptIndex(
      (prev) => (prev + 1) % prompts.length
    );

    setReflection("");
  }

  // Save reflection to existing journal

  function saveReflection() {
    if (!reflection.trim()) {
      alert("Please write your reflection.");
      return;
    }

    try {
      const stored = JSON.parse(
        localStorage.getItem("mindos-journal")
      );

      const entries = Array.isArray(stored)
        ? stored
        : [];

      const newEntry = {
        id: crypto.randomUUID(),
        title: "Guided Reflection",
        content:
          prompts[promptIndex] +
          "\n\n" +
          reflection.trim(),
        date: new Date().toISOString()
      };

      localStorage.setItem(
        "mindos-journal",
        JSON.stringify([newEntry, ...entries])
      );

      setReflection("");

      alert("Reflection saved to your journal!");
    } catch {
      alert("Unable to save reflection.");
    }
  }

  return (
    <div className="recovery-page">
      <h1>Recovery Toolkit</h1>

      <p>
        Small steps towards emotional well-being.
      </p>

      <div className="recovery-grid">

        {/* Breathing Exercise */}

        <div className="recovery-card">
          <div className="recovery-heading">
            <Wind size={25} />
            <h2>Guided Breathing</h2>
          </div>

          <p>Take a moment for yourself.</p>

          <div className="breathing-area">
            <div
              className={`breathing-circle ${
                isRunning ? `phase-${phase}` : ""
              }`}
            >
              <span>
                {isRunning
                  ? breathingPhases[phase].name
                  : "Ready?"}
              </span>

              <h2>{seconds}</h2>
            </div>
          </div>

          <p className="breathing-instructions">
            Inhale 4s · Hold 2s · Exhale 6s
          </p>

          <p className="cycle-count">
            Completed cycles: {cycles}
          </p>

          <button
            className="recovery-btn"
            onClick={
              isRunning
                ? stopBreathing
                : startBreathing
            }
          >
            {isRunning
              ? "Stop Exercise"
              : "Start Breathing"}
          </button>

          <small className="recovery-hint">
            Breathe comfortably. Skip the hold or stop
            if you feel uncomfortable.
          </small>
        </div>

        {/* Grounding Exercise */}

        <div className="recovery-card">
          <div className="recovery-heading">
            <Leaf size={25} />
            <h2>5-4-3-2-1 Grounding</h2>
          </div>

          <p>
            Bring your attention to the present moment.
          </p>

          <div className="grounding-steps">
            {groundingSteps.map((step, index) => (
              <label
                key={index}
                className={`grounding-step ${
                  completedSteps.includes(index)
                    ? "completed"
                    : ""
                }`}
              >
                <input
                  type="checkbox"
                  checked={completedSteps.includes(index)}
                  onChange={() => toggleStep(index)}
                />

                <span>{step}</span>
              </label>
            ))}
          </div>

          <div className="grounding-progress">
            <div
              style={{
                width:
                  `${completedSteps.length / 5 * 100}%`
              }}
            />
          </div>

          <p>
            {completedSteps.length} of 5 steps completed
          </p>

          {completedSteps.length === 5 && (
            <p className="grounding-message">
              Exercise complete. Notice how you feel now.
            </p>
          )}

          <button
            className="recovery-outline-btn"
            onClick={() => setCompletedSteps([])}
          >
            <RefreshCw size={16} />
            Reset Exercise
          </button>
        </div>

        {/* Affirmations */}

        <div className="recovery-card affirmation-card">
          <div className="recovery-heading">
            <Heart size={25} />
            <h2>Positive Affirmations</h2>
          </div>

          <div className="affirmation-text">
            “{affirmations[affirmationIndex]}”
          </div>

          <p>
            {affirmationIndex + 1} / {affirmations.length}
          </p>

          <button
            className="recovery-btn"
            onClick={nextAffirmation}
          >
            Next Affirmation
          </button>
        </div>

        {/* Guided Reflection */}

        <div className="recovery-card">
          <div className="recovery-heading">
            <BookOpen size={25} />
            <h2>Guided Reflection</h2>
          </div>

          <div className="reflection-prompt">
            {prompts[promptIndex]}
          </div>

          <textarea
            className="reflection-input"
            placeholder="Write your thoughts here..."
            value={reflection}
            onChange={(e) =>
              setReflection(e.target.value)
            }
          />

          <div className="reflection-actions">
            <button
              className="recovery-btn"
              onClick={saveReflection}
            >
              Save to Journal
            </button>

            <button
              className="recovery-outline-btn"
              onClick={nextPrompt}
            >
              Next Prompt
            </button>
          </div>
        </div>

      </div>

      <p className="recovery-disclaimer">
        These exercises are optional wellness activities,
        not a replacement for professional mental health care.
      </p>
    </div>
  );
}

export default Recovery;
