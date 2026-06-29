import { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

function AdminLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-[#050505] text-white flex">
      <Sidebar collapsed={collapsed} />

      <main className="flex-1 p-8 overflow-auto">
        <Topbar setCollapsed={setCollapsed} />
        {children}
      </main>
    </div>
  );
}

export default AdminLayout;