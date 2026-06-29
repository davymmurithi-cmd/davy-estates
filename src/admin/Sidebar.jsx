import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  PlusCircle,
  Users,
  MessageSquare,
} from "lucide-react";

function Sidebar({ collapsed }) {
  const location = useLocation();

  const menu = [
    {
      name: "Dashboard",
      icon: <LayoutDashboard size={20} />,
      path: "/admin/dashboard",
    },
    {
      name: "Properties",
      icon: <Building2 size={20} />,
      path: "/admin/properties",
    },
    {
      name: "Add Property",
      icon: <PlusCircle size={20} />,
      path: "/admin/add-property",
    },
    {
      name: "Leads",
      icon: <Users size={20} />,
      path: "/admin/leads",
    },
    {
      name: "Messages",
      icon: <MessageSquare size={20} />,
      path: "/admin/messages",
    },
  ];

  return (
    <aside
      className={`${
        collapsed ? "w-24" : "w-72"
      } transition-all duration-300 bg-white/5 backdrop-blur-xl border-r border-white/10`}
    >
      <div className="p-6">
        {!collapsed && (
          <h1 className="text-2xl font-bold text-yellow-500">
            DAVY ADMIN
          </h1>
        )}
      </div>

      <nav className="p-4 space-y-3">
        {menu.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`flex items-center gap-3 p-4 rounded-xl transition ${
              location.pathname === item.path
                ? "bg-yellow-500 text-black"
                : "hover:bg-white/10"
            }`}
          >
            {item.icon}
            {!collapsed && item.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;