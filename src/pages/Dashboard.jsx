
import { Link } from "react-router-dom";
import {
  Heart,
  BookOpen,
  Activity,
  Leaf,
  CalendarCheck,
  ArrowRight
} from "lucide-react";

import "./Dashboard.css";

function Dashboard() {
  let checkIns = [];

  try {
    checkIns = JSON.parse(
      localStorage.getItem("mindos-checkins")
    ) || [];
  } catch {
    checkIns = [];
  }

  const totalCheckIns = checkIns.length;

  const latestMood =
    totalCheckIns > 0 ? checkIns[0].mood : "No data";

  const averageIntensity =
    totalCheckIns > 0
      ? (
          checkIns.reduce(
            (sum, item) => sum + item.intensity,
            0
          ) / totalCheckIns
        ).toFixed(1)
      : 0;

  const recentCheckIns = checkIns.slice(0, 3);

  const actions = [
    {
      title: "Mood Check-In",
      description: "Understand your emotions",
      path: "/mood",
      icon: Heart
    },
    {
      title: "Personal Journal",
      description: "Express your thoughts",
      path: "/journal",
      icon: BookOpen
    },
    {
      title: "Trigger Tracker",
      description: "Understand your patterns",
      path: "/triggers",
      icon: Activity
    },
    {
      title: "Recovery Toolkit",
      description: "Take time for yourself",
      path: "/recovery",
      icon: Leaf
    }
  ];

  return (
    <div className="dashboard">

      <div className="welcome-section">
        <h1>Welcome to MindOS 🌿</h1>
        <p>
          Every small step is part of your healing journey.
        </p>
      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <CalendarCheck size={28} />
          <p>Total Check-Ins</p>
          <h2>{totalCheckIns}</h2>
        </div>

        <div className="stat-card">
          <Heart size={28} />
          <p>Latest Mood</p>
          <h2>{latestMood}</h2>
        </div>

        <div className="stat-card">
          <Activity size={28} />
          <p>Average Intensity</p>
          <h2>{averageIntensity}/5</h2>
        </div>

      </div>

      <h2 className="section-title">Quick Actions</h2>

      <div className="actions-grid">
        {actions.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.path}
              to={item.path}
              className="action-card"
            >
              <Icon size={28} />

              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <ArrowRight
                size={20}
                className="action-arrow"
              />
            </Link>
          );
        })}
      </div>

      <h2 className="section-title">
        Recent Check-Ins
      </h2>

      <div className="recent-section">
        {recentCheckIns.length === 0 ? (
          <div className="empty-state">
            <p>No mood check-ins yet.</p>

            <Link to="/mood">
              Create your first check-in
            </Link>
          </div>
        ) : (
          recentCheckIns.map((item) => (
            <div
              className="recent-card"
              key={item.id}
            >
              <div>
                <h3>{item.mood}</h3>
                <p>{item.thought}</p>
                <small>
                  {new Date(item.date).toLocaleDateString()}
                </small>
              </div>

              <span className="intensity-label">
                {item.intensity}/5
              </span>
            </div>
          ))
        )}
      </div>

    </div>
  );
}

export default Dashboard;
