import { useState } from "react";
import { Bell, Menu, Search, X } from "lucide-react";
import { useAdmin } from "./AdminContext";

function Topbar({ setCollapsed }) {
  const { admin, leads = [], messages = [] } = useAdmin();
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [...leads, ...messages];

  return (
    <header className="mb-8">
      <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl px-6 py-4 flex items-center justify-between shadow-xl">
        {/* Left Side */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setCollapsed((prev) => !prev)}
            className="p-3 rounded-xl hover:bg-white/10 transition"
          >
            <Menu />
          </button>

          {/* Search */}
          <div className="hidden md:flex items-center gap-3 bg-black/30 px-4 py-3 rounded-2xl border border-white/10 min-w-[320px]">
            <Search size={18} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search properties, leads..."
              className="bg-transparent outline-none w-full text-sm"
            />
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-5">
          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() =>
                setShowNotifications(!showNotifications)
              }
              className="relative p-3 rounded-xl hover:bg-white/10 transition"
            >
              <Bell />

              {notifications.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 w-5 h-5 rounded-full text-xs flex items-center justify-center">
                  {notifications.length}
                </span>
              )}
            </button>

            {/* Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 top-14 w-96 bg-[#111] border border-white/10 rounded-3xl shadow-2xl p-4 z-50">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-lg">
                    Notifications
                  </h3>

                  <button
                    onClick={() =>
                      setShowNotifications(false)
                    }
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="space-y-3 max-h-80 overflow-auto">
                  {notifications.length === 0 ? (
                    <p className="text-gray-400">
                      No notifications
                    </p>
                  ) : (
                    notifications.map((item) => (
                      <div
                        key={item.id}
                        className="bg-white/5 rounded-2xl p-3"
                      >
                        <p className="font-semibold">
                          {item.name}
                        </p>

                        <p className="text-sm text-gray-400">
                          {item.email}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Profile */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-700 flex items-center justify-center text-black font-bold text-lg">
              {admin?.name?.charAt(0) || "A"}
            </div>

            <div className="hidden md:block">
              <p className="font-semibold">
                Hello, {admin?.name || "Admin"}
              </p>
              <p className="text-sm text-gray-400">
                {admin?.role || "Administrator"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Topbar;