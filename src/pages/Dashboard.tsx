import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar.tsx";
import UserInfo from "../components/UserInfo.tsx";
import Stats from "../components/Stats.tsx";
import Activity from "../components/Activity.tsx";
import { useNavigate } from "react-router-dom";
import type { User } from "../utils/interfaces/User.tsx";
import { Menu, X } from "lucide-react";

const Dashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const getLoggedInUser = () => {
      const loggedInUser = localStorage.getItem("loggedInUser");
      if (loggedInUser) {
        const user: User = JSON.parse(loggedInUser);
        setUser(() => user);
      } else {
        navigate("/login");
      }
    };
    getLoggedInUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="w-full bg-gray-100 flex">
      {!open && (
        <button
          className="md:hidden fixed top-3 left-2 z-50"
          onClick={() => setOpen(true)}
        >
          <Menu size={24} />
        </button>
      )}

      <div
        className={`
          fixed inset-y-0 left-0 z-40 w-64 bg-white shadow transform
          transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:static
        `}
      >
        <Sidebar />

        <X
          size={24}
          className="md:hidden absolute top-4 right-4 text-gray-600"
          onClick={() => setOpen(false)}
        />
      </div>

      <main className="h-screen flex-1 p-8 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Welcome, {user?.name}</h1>
          <p className="text-gray-600">Here is your dashboard overview.</p>
        </div>

        {user && <UserInfo user={user} />}
        <Stats />
        <Activity />
      </main>
    </div>
  );
};

export default Dashboard;
