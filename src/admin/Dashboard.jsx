import AdminLayout from "./AdminLayout";
import { useAdmin } from "./AdminContext";
import { Building2, Users, Mail, TrendingUp } from "lucide-react";

function Dashboard() {
  const { admin, properties, leads, messages, stats } = useAdmin();

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <p className="uppercase tracking-[0.35em] text-yellow-500 text-sm">
            Admin Dashboard
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-2">
            Welcome back, {admin?.name}
          </h1>

          <p className="text-gray-400 mt-3">
            Monitor listings, leads, messages and performance in real-time.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
            <div className="flex justify-between items-center">
              <p className="text-gray-400">Properties</p>
              <Building2 className="text-yellow-500" />
            </div>
            <h2 className="text-4xl font-bold mt-4 text-yellow-500">
              {stats.totalProperties}
            </h2>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
            <div className="flex justify-between items-center">
              <p className="text-gray-400">Leads</p>
              <Users className="text-yellow-500" />
            </div>
            <h2 className="text-4xl font-bold mt-4 text-yellow-500">
              {stats.totalLeads}
            </h2>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
            <div className="flex justify-between items-center">
              <p className="text-gray-400">Messages</p>
              <Mail className="text-yellow-500" />
            </div>
            <h2 className="text-4xl font-bold mt-4 text-yellow-500">
              {stats.totalMessages}
            </h2>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
            <div className="flex justify-between items-center">
              <p className="text-gray-400">Sold</p>
              <TrendingUp className="text-yellow-500" />
            </div>
            <h2 className="text-4xl font-bold mt-4 text-yellow-500">
              {stats.soldProperties}
            </h2>
          </div>
        </div>

        {/* Main Panels */}
        <div className="grid xl:grid-cols-2 gap-8">
          {/* Recent Properties */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
            <h2 className="text-2xl font-bold mb-6">
              Recent Properties
            </h2>

            <div className="space-y-4">
              {properties.slice(0, 4).map((property) => (
                <div
                  key={property.id}
                  className="flex items-center gap-4 bg-black/30 rounded-2xl p-4"
                >
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-20 h-20 object-cover rounded-xl"
                  />

                  <div className="flex-1">
                    <h3 className="font-bold">{property.title}</h3>
                    <p className="text-gray-400 text-sm">
                      {property.location}
                    </p>
                  </div>

                  <span className="text-yellow-500 font-bold">
                    {property.price}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Leads */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
            <h2 className="text-2xl font-bold mb-6">
              Recent Leads
            </h2>

            <div className="space-y-4">
              {leads.length === 0 ? (
                <p className="text-gray-400">No leads yet.</p>
              ) : (
                leads.slice(0, 5).map((lead) => (
                  <div
                    key={lead.id}
                    className="bg-black/30 rounded-2xl p-4"
                  >
                    <h3 className="font-bold">{lead.name}</h3>
                    <p className="text-gray-400">{lead.email}</p>
                    <p className="text-yellow-500 mt-2">
                      {lead.property}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

export default Dashboard;