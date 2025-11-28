import Sidebar from "../components/Sidebar.tsx";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Setting = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const getLoggedInUser = () => {
    const loggedInUser = localStorage.getItem("loggedInUser");
    if (!loggedInUser) {
      navigate("/login");
    }
  };

  useEffect(() => {
    getLoggedInUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="w-full bg-gray-100 flex">
      <button
        className="md:hidden p-4 fixed top-2 left-2 z-50 bg-white shadow rounded"
        onClick={() => setOpen(true)}
      >
        <Menu size={24} />
      </button>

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
        <h1 className="text-3xl font-bold">Settings</h1>
      </main>
    </div>
  );
};

export default Setting;
