import AdminLayout from "./AdminLayout";
import { useAdmin } from "./AdminContext";
import { MailOpen } from "lucide-react";

function Messages() {
  const { messages } = useAdmin();

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <p className="uppercase tracking-[0.3em] text-yellow-500 text-sm">
            COMMUNICATION
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-2">
            Messages
          </h1>

          <p className="text-gray-400 mt-3">
            All customer messages and inquiries appear here.
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
          <p className="text-gray-400">Unread Messages</p>
          <h2 className="text-4xl font-bold text-yellow-500 mt-2">
            {messages.length}
          </h2>
        </div>

        {messages.length === 0 ? (
          <div className="bg-white/5 border border-white/10 rounded-3xl p-12 text-center">
            <MailOpen size={48} className="mx-auto mb-4 text-yellow-500" />
            <h3 className="text-2xl font-semibold">No Messages</h3>
            <p className="text-gray-400 mt-3">
              Incoming client messages will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl"
              >
                <h3 className="text-xl font-bold">{msg.name}</h3>
                <p className="text-gray-400 mt-1">{msg.email}</p>
                <p className="mt-4 text-gray-300">{msg.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

export default Messages;