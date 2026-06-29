import AdminLayout from "./AdminLayout";
import { useAdmin } from "./AdminContext";
import { Mail, Phone, Building2 } from "lucide-react";

function Leads() {
  const { leads } = useAdmin();

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <p className="uppercase tracking-[0.3em] text-yellow-500 text-sm">
            CRM
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mt-2">
            Client Leads
          </h1>
          <p className="text-gray-400 mt-3">
            Monitor all buyer inquiries and property interests.
          </p>
        </div>

        {/* Stats */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
          <p className="text-gray-400">Total Leads</p>
          <h2 className="text-4xl font-bold text-yellow-500 mt-2">
            {leads.length}
          </h2>
        </div>

        {/* Leads List */}
        {leads.length === 0 ? (
          <div className="bg-white/5 border border-white/10 rounded-3xl p-12 text-center">
            <h3 className="text-2xl font-semibold">No Leads Yet</h3>
            <p className="text-gray-400 mt-3">
              New inquiries will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="grid gap-6">
            {leads.map((lead) => (
              <div
                key={lead.id}
                className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:border-yellow-500/30 transition"
              >
                <div className="flex flex-col md:flex-row justify-between gap-6">
                  <div>
                    <h3 className="text-2xl font-bold">{lead.name}</h3>

                    <div className="space-y-2 mt-4 text-gray-400">
                      <p className="flex items-center gap-2">
                        <Mail size={16} />
                        {lead.email}
                      </p>

                      {lead.phone && (
                        <p className="flex items-center gap-2">
                          <Phone size={16} />
                          {lead.phone}
                        </p>
                      )}

                      {lead.property && (
                        <p className="flex items-center gap-2 text-yellow-500">
                          <Building2 size={16} />
                          Interested in: {lead.property}
                        </p>
                      )}
                    </div>
                  </div>

                  <button className="px-6 py-3 rounded-full bg-gradient-to-r from-yellow-700 to-yellow-500 text-black font-bold">
                    Contact Lead
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

export default Leads;