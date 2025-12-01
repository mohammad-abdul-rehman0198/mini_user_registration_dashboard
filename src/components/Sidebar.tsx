import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  return (
    <aside className="fixed top-0 left-0 w-64 h-screen bg-white shadow-md p-5 space-y-5">
      <h2 className="text-2xl font-bold text-blue-600">My Dashboard</h2>

      <nav className="w-full space-y-3">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `block p-2 rounded hover:bg-blue-100 ${
              isActive ? "bg-blue-100" : ""
            }`
          }
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/setting"
          className={({ isActive }) =>
            `block p-2 rounded hover:bg-blue-100 ${
              isActive ? "bg-blue-100" : ""
            }`
          }
        >
          Settings
        </NavLink>
        <button
          onClick={handleLogout}
          className="w-full block text-start p-2 rounded hover:bg-blue-100 cursor-pointer"
        >
          Logout
        </button>
      </nav>
    </aside>
  );
};

export default Sidebar;
