import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AdminProvider } from "./admin/AdminContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";

import AdminLogin from "./admin/AdminLogin";
import Dashboard from "./admin/Dashboard";
import AddProperty from "./admin/AddProperty";
import ManageProperties from "./admin/ManageProperties";
import Leads from "./admin/Leads";
import Messages from "./admin/Messages";

function PublicSite() {
  return (
    <div className="min-h-screen bg-[#070707] text-white selection:bg-yellow-500 selection:text-black">
      {/* Luxury background glow */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-500/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-700/10 blur-[120px] rounded-full"></div>
      </div>

      <Navbar />
      <Home />
      <Footer />
    </div>
  );
}

function AdminWrapper({ children }) {
  return <AdminProvider>{children}</AdminProvider>;
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#050505] text-white">
        <Routes>
          {/* Public Website */}
          <Route path="/" element={<PublicSite />} />

          {/* Admin Login */}
          <Route path="/admin" element={<AdminLogin />} />

          {/* Admin Panel */}
          <Route
            path="/admin/dashboard"
            element={
              <AdminWrapper>
                <Dashboard />
              </AdminWrapper>
            }
          />

          <Route
            path="/admin/add-property"
            element={
              <AdminWrapper>
                <AddProperty />
              </AdminWrapper>
            }
          />

          <Route
            path="/admin/properties"
            element={
              <AdminWrapper>
                <ManageProperties />
              </AdminWrapper>
            }
          />
<Route
  path="/admin/messages"
  element={
    <AdminWrapper>
      <Messages />
    </AdminWrapper>
  }
/>
          <Route
            path="/admin/leads"
            element={
              <AdminWrapper>
                <Leads />
              </AdminWrapper>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;