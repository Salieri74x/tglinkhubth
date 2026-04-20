import { Outlet, Link, useLocation } from "react-router-dom";
import { Home, Users } from "lucide-react";

function AdminLayout() {
  const location = useLocation();

  const menu = [
    { name: "Dashboard", path: "/admin", icon: <Home size={18} /> },
    { name: "จัดการกลุ่ม", path: "/admin/groups", icon: <Users size={18} /> }
  ];

  return (
    <div className="flex min-h-screen bg-[#020617] text-white">

      {/* SIDEBAR */}
      <div className="w-64 bg-black/40 border-r border-white/10 p-6">
        <h1 className="text-xl font-bold mb-6">⚡ Admin Panel</h1>

        <div className="space-y-2">
          {menu.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition
              ${location.pathname === item.path ? "bg-blue-500/20 text-white" : "text-white/60 hover:text-white hover:bg-white/5"}`}
            >
              {item.icon}
              {item.name}
            </Link>
          ))}
        </div>
      </div>

      {/* CONTENT */}
      <div className="flex-1 p-8">
        <Outlet />
      </div>

    </div>
  );
}

export default AdminLayout;