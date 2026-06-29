import AdminLayout from "./AdminLayout";
import { useAdmin } from "./AdminContext";
import {
  Search,
  Pencil,
  Trash2,
  Filter,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";

function ManageProperties() {
  const { properties, setProperties } = useAdmin();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [page, setPage] = useState(1);

  const pageSize = 5;

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const matchesSearch =
        property.title?.toLowerCase().includes(search.toLowerCase()) ||
        property.location?.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || property.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [properties, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredProperties.length / pageSize));

  const paginatedProperties = filteredProperties.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const stats = {
    total: properties.length,
    available: properties.filter((p) => p.status === "Available").length,
    sold: properties.filter((p) => p.status === "Sold").length,
    pending: properties.filter((p) => p.status === "Pending").length,
  };

  function deleteProperty(id) {
    setProperties(properties.filter((p) => p.id !== id));
    setDeleteId(null);
  }

  return (
    <AdminLayout>
      <div className="min-h-screen text-white">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold">Manage Properties</h1>
          <p className="text-gray-400 mt-2">
            Monitor, edit and manage all property listings
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-5 mt-8">
          <StatCard title="Total" value={stats.total} />
          <StatCard title="Available" value={stats.available} />
          <StatCard title="Sold" value={stats.sold} />
          <StatCard title="Pending" value={stats.pending} />
        </div>

        {/* Filters */}
        <div className="grid md:grid-cols-3 gap-4 mt-8">
          <div className="relative md:col-span-2">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search property..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 outline-none"
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/5 border border-white/10 outline-none"
            >
              <option>All</option>
              <option>Available</option>
              <option>Sold</option>
              <option>Pending</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="mt-10 rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-white/10">
                <tr>
                  <th className="p-5 text-left">Property</th>
                  <th className="p-5 text-left">Location</th>
                  <th className="p-5 text-left">Price</th>
                  <th className="p-5 text-left">Status</th>
                  <th className="p-5 text-left">Actions</th>
                </tr>
              </thead>

              <tbody>
                {paginatedProperties.length ? (
                  paginatedProperties.map((property) => (
                    <tr
                      key={property.id}
                      className="border-t border-white/10 hover:bg-white/5 transition"
                    >
                      <td className="p-5">
                        <div className="flex items-center gap-4">
                          <img
                            src={property.image}
                            alt={property.title}
                            className="w-16 h-16 rounded-xl object-cover"
                          />
                          <span>{property.title}</span>
                        </div>
                      </td>

                      <td className="p-5">{property.location}</td>
                      <td className="p-5 text-yellow-500">{property.price}</td>

                      <td className="p-5">
                        <StatusBadge status={property.status} />
                      </td>

                      <td className="p-5">
                        <div className="flex gap-3">
                          <button
                            onClick={() => setSelectedProperty(property)}
                            className="p-3 rounded-xl bg-blue-500/20 hover:bg-blue-500/30"
                          >
                            <Pencil size={18} />
                          </button>

                          <button
                            onClick={() => setDeleteId(property.id)}
                            className="p-3 rounded-xl bg-red-500/20 hover:bg-red-500/30"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center py-10 text-gray-400">
                      No properties found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        <div className="flex justify-end gap-4 mt-6">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="p-3 rounded-xl bg-white/5 disabled:opacity-30"
          >
            <ChevronLeft />
          </button>

          <span className="self-center">
            Page {page} of {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="p-3 rounded-xl bg-white/5 disabled:opacity-30"
          >
            <ChevronRight />
          </button>
        </div>

        {/* Edit Modal */}
        {selectedProperty && (
          <Modal onClose={() => setSelectedProperty(null)}>
            <h2 className="text-2xl font-bold mb-4">Edit Property</h2>
            <p>{selectedProperty.title}</p>
            <p className="text-gray-400 mt-2">
              Backend form hookup comes next.
            </p>
          </Modal>
        )}

        {/* Delete Modal */}
        {deleteId && (
          <Modal onClose={() => setDeleteId(null)}>
            <h2 className="text-2xl font-bold mb-4">Delete Property?</h2>
            <button
              onClick={() => deleteProperty(deleteId)}
              className="px-5 py-3 rounded-xl bg-red-500 mt-4"
            >
              Confirm Delete
            </button>
          </Modal>
        )}
      </div>
    </AdminLayout>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
      <p className="text-gray-400">{title}</p>
      <h2 className="text-4xl font-bold text-yellow-500 mt-2">{value}</h2>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles =
    status === "Sold"
      ? "bg-red-500/20 text-red-400"
      : status === "Pending"
      ? "bg-yellow-500/20 text-yellow-400"
      : "bg-green-500/20 text-green-400";

  return (
    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${styles}`}>
      {status}
    </span>
  );
}

function Modal({ children, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-zinc-900 p-8 rounded-3xl w-full max-w-lg relative">
        <button className="absolute top-4 right-4" onClick={onClose}>
          <X />
        </button>
        {children}
      </div>
    </div>
  );
}

export default ManageProperties;