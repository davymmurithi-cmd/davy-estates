import { createContext, useContext, useState } from "react";

const AdminContext = createContext();

export function AdminProvider({ children }) {
  // Logged-in Admin (later from Supabase Auth)
  const [admin, setAdmin] = useState({
    id: 1,
    name: "David",
    email: "admin@davyestates.com",
    role: "Super Admin",
  });

  // Properties
  const [properties, setProperties] = useState([
    {
      id: 1,
      title: "Luxury Villa",
      location: "Karen, Nairobi",
      price: "KSh 58M",
      status: "Available",
      image:
        "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1200",
      createdAt: new Date(),
    },
    {
      id: 2,
      title: "Beach House",
      location: "Diani",
      price: "KSh 72M",
      status: "Sold",
      image:
        "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=1200",
      createdAt: new Date(),
    },
  ]);

  // Leads from Contact / Property inquiries
  const [leads, setLeads] = useState([
    {
      id: 1,
      name: "John Doe",
      email: "john@gmail.com",
      phone: "+254700000001",
      property: "Luxury Villa",
      createdAt: new Date(),
    },
  ]);

  // Messages from contact form
  const [messages, setMessages] = useState([
    {
      id: 1,
      name: "Jane Smith",
      email: "jane@gmail.com",
      message: "I’m interested in the penthouse listing.",
      createdAt: new Date(),
    },
  ]);

  // Dashboard computed stats (dynamic)
  const stats = {
    totalProperties: properties.length,
    totalLeads: leads.length,
    totalMessages: messages.length,
    soldProperties: properties.filter((p) => p.status === "Sold").length,
    availableProperties: properties.filter(
      (p) => p.status === "Available"
    ).length,
  };

  // Add Property
  const addProperty = (propertyData) => {
    const newProperty = {
      id: Date.now(),
      ...propertyData,
      createdAt: new Date(),
    };

    setProperties((prev) => [...prev, newProperty]);
  };

  // Delete Property
  const deleteProperty = (id) => {
    setProperties((prev) => prev.filter((property) => property.id !== id));
  };

  // Add Lead
  const addLead = (leadData) => {
    const newLead = {
      id: Date.now(),
      ...leadData,
      createdAt: new Date(),
    };

    setLeads((prev) => [...prev, newLead]);
  };

  // Add Message
  const addMessage = (messageData) => {
    const newMessage = {
      id: Date.now(),
      ...messageData,
      createdAt: new Date(),
    };

    setMessages((prev) => [...prev, newMessage]);
  };

  return (
    <AdminContext.Provider
      value={{
        admin,
        setAdmin,

        properties,
        setProperties,
        addProperty,
        deleteProperty,

        leads,
        setLeads,
        addLead,

        messages,
        setMessages,
        addMessage,

        stats,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);

  if (!context) {
    throw new Error("useAdmin must be used inside AdminProvider");
  }

  return context;
}