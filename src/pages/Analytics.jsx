
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar
} from "recharts";

import {
  Heart,
  Activity,
  CalendarCheck
} from "lucide-react";

import "./Analytics.css";

function Analytics() {
  function getStoredData(key) {
    try {
      const data = JSON.parse(localStorage.getItem(key));
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  }

  const checkIns = getStoredData("mindos-checkins");
  const triggers = getStoredData("mindos-triggers");

  const colors = {
    Happy: "#a7c3a1",
    Sad: "#9faec9",
    Anxious: "#e5bd83",
    Angry: "#d8a0a0",
    Lonely: "#b6a3cb",
    Calm: "#56866a"
  };

  // Calculate mood frequencies

  const moodCounts = {};

  checkIns.forEach((item) => {
    moodCounts[item.mood] =
      (moodCounts[item.mood] || 0) + 1;
  });

  const moodData = Object.entries(moodCounts)
    .map(([name, value]) => ({
      name,
      value
    }))
    .sort((a, b) => b.value - a.value);

  // Calculate most frequently recorded mood

  const mostCommonMood =
    moodData.length > 0
      ? moodData[0].name
      : "No data";

  // Calculate average intensity

  const averageIntensity =
    checkIns.length > 0
      ? (
          checkIns.reduce(
            (sum, item) => sum + item.intensity,
            0
          ) / checkIns.length
        ).toFixed(1)
      : "—";

  // Prepare intensity trend data

  const intensityData = [...checkIns]
    .reverse()
    .slice(-10)
    .map((item, index) => ({
      entry: index + 1,
      date: new Date(item.date).toLocaleDateString(
        "en-IN",
        {
          day: "numeric",
          month: "short"
        }
      ),
      intensity: item.intensity,
      mood: item.mood
    }));

  // Calculate trigger frequencies

  const triggerCounts = {};

  triggers.forEach((item) => {
    triggerCounts[item.category] =
      (triggerCounts[item.category] || 0) + 1;
  });

  const triggerData = Object.entries(triggerCounts)
    .map(([name, count]) => ({
      name,
      count
    }))
    .sort((a, b) => b.count - a.count);

  return (
    <div className="analytics-page">
      <h1>Mood Analytics</h1>

      <p>
        Understand your emotions through patterns
        and insights.
      </p>

      <div className="analytics-stats">

        <div className="analytics-stat">
          <CalendarCheck size={28} />
          <p>Total Check-Ins</p>
          <h2>{checkIns.length}</h2>
        </div>

        <div className="analytics-stat">
          <Heart size={28} />
          <p>Most Recorded Mood</p>
          <h2>{mostCommonMood}</h2>
        </div>

        <div className="analytics-stat">
          <Activity size={28} />
          <p>Average Intensity</p>
          <h2>
            {checkIns.length > 0
              ? `${averageIntensity}/5`
              : "—"}
          </h2>
        </div>

      </div>

      <div className="analytics-charts">

        {/* Mood distribution pie chart */}

        <div className="chart-card">
          <h2>Mood Distribution</h2>
          <p>How often you record each emotion.</p>

          {moodData.length === 0 ? (
            <div className="chart-empty">
              No mood data available yet.
            </div>
          ) : (
            <ResponsiveContainer
              width="100%"
              height={300}
            >
              <PieChart>
                <Pie
                  data={moodData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  innerRadius={65}
                  outerRadius={100}
                  paddingAngle={3}
                >
                  {moodData.map((item) => (
                    <Cell
                      key={item.name}
                      fill={
                        colors[item.name] || "#56866a"
                      }
                    />
                  ))}
                </Pie>

                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Emotional intensity line chart */}

        <div className="chart-card">
          <h2>Emotional Intensity Trend</h2>
          <p>Your latest 10 mood check-ins.</p>

          {intensityData.length === 0 ? (
            <div className="chart-empty">
              Record your mood to see your trend.
            </div>
          ) : (
            <ResponsiveContainer
              width="100%"
              height={300}
            >
              <LineChart data={intensityData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#e5ede2"
                />

                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 12 }}
                />

                <YAxis
                  domain={[1, 5]}
                  ticks={[1, 2, 3, 4, 5]}
                />

                <Tooltip />

                <Line
                  type="linear"
                  dataKey="intensity"
                  stroke="#56866a"
                  strokeWidth={3}
                  dot={{ r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Trigger frequency bar chart */}

        <div className="chart-card full-width">
          <h2>Most Frequent Triggers</h2>
          <p>Categories you record most frequently.</p>

          {triggerData.length === 0 ? (
            <div className="chart-empty">
              No triggers recorded yet.
            </div>
          ) : (
            <ResponsiveContainer
              width="100%"
              height={320}
            >
              <BarChart
                data={triggerData}
                layout="vertical"
                margin={{ left: 15, right: 20 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#e5ede2"
                />

                <XAxis
                  type="number"
                  allowDecimals={false}
                />

                <YAxis
                  type="category"
                  dataKey="name"
                  width={100}
                  tick={{ fontSize: 12 }}
                />

                <Tooltip />

                <Bar
                  dataKey="count"
                  fill="#56866a"
                  radius={[0, 6, 6, 0]}
                  barSize={25}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

      </div>

      <div className="analytics-note">
        These insights reflect your recorded entries.
        They are intended for personal reflection,
        not medical diagnosis.
      </div>
    </div>
  );
}

export default Analytics;
