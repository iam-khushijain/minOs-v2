
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Heart,
  BookOpen,
  Activity,
  BarChart3,
  Leaf
} from "lucide-react";

import "./Sidebar.css";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Mood Check-In", path: "/mood", icon: Heart },
    { name: "Journal", path: "/journal", icon: BookOpen },
    { name: "Trigger Tracker", path: "/triggers", icon: Activity },
    { name: "Analytics", path: "/analytics", icon: BarChart3 },
    { name: "Recovery", path: "/recovery", icon: Leaf }
  ];

  return (
    <aside className="sidebar">
      <h1 className="logo">MindOS.</h1>
      <p className="tagline">Your wellness space</p>

      <nav className="navigation">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <p className="sidebar-footer">
        Heal at your own pace.
      </p>
    </aside>
  );
}

export default Sidebar;
