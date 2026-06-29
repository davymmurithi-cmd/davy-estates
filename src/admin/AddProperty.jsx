import AdminLayout from "./AdminLayout";
import { useAdmin } from "./AdminContext";
import { Upload, X, Sparkles } from "lucide-react";
import { useState } from "react";

function AddProperty() {
  const { properties, setProperties } = useAdmin();

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    mapLink: "",
    price: "",
    status: "Available",
    beds: "",
    baths: "",
    description: "",
  });

  const [images, setImages] = useState([]);
  const [success, setSuccess] = useState(false);

  const propertyCode = `DVY-${new Date().getFullYear()}-${String(
    properties.length + 1
  ).padStart(5, "0")}`;

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleImageUpload(e) {
    const files = Array.from(e.target.files);
    const previews = files.map((file) => ({
      id: Date.now() + Math.random(),
      url: URL.createObjectURL(file),
    }));

    setImages((prev) => [...prev, ...previews]);
  }

  function removeImage(id) {
    setImages(images.filter((img) => img.id !== id));
  }

  function generateDescription() {
    const desc = `Experience luxury living in this ${formData.beds || "spacious"}-bedroom property located in ${formData.location || "a prime area"}. Featuring ${formData.baths || "modern"} bathrooms, premium finishes, expansive interiors, and exceptional investment potential, this home offers unmatched comfort and elegance.`;
    setFormData({ ...formData, description: desc });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!formData.title || !formData.location || !formData.price) {
      alert("Fill required fields.");
      return;
    }

    const newProperty = {
      id: Date.now(),
      code: propertyCode,
      ...formData,
      image:
        images[0]?.url ||
        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200",
      gallery: images,
    };

    setProperties([...properties, newProperty]);

    setFormData({
      title: "",
      location: "",
      mapLink: "",
      price: "",
      status: "Available",
      beds: "",
      baths: "",
      description: "",
    });

    setImages([]);
    setSuccess(true);

    setTimeout(() => setSuccess(false), 3000);
  }

  return (
    <AdminLayout>
      <div className="min-h-screen text-white">
        <h1 className="text-4xl font-bold">Add Property</h1>
        <p className="text-gray-400 mt-2">
          Create premium luxury listings
        </p>

        {success && (
          <div className="mt-5 bg-green-500/20 border border-green-500 text-green-400 p-4 rounded-2xl">
            Property added successfully
          </div>
        )}

        <div className="mt-5 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-4">
          Property Code:
          <span className="text-yellow-500 font-bold ml-2">
            {propertyCode}
          </span>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid lg:grid-cols-3 gap-8 mt-8"
        >
          <div className="lg:col-span-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
            <div className="grid md:grid-cols-2 gap-6">
              <Input
                label="Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
              />

              <Input
                label="Location"
                name="location"
                value={formData.location}
                onChange={handleChange}
              />

              <Input
                label="Google Maps Link"
                name="mapLink"
                value={formData.mapLink}
                onChange={handleChange}
              />

              <Input
                label="Price"
                name="price"
                value={formData.price}
                onChange={handleChange}
              />

              <Input
                label="Bedrooms"
                name="beds"
                value={formData.beds}
                onChange={handleChange}
              />

              <Input
                label="Bathrooms"
                name="baths"
                value={formData.baths}
                onChange={handleChange}
              />

              <div>
                <label className="block mb-2 text-gray-400">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full p-4 rounded-2xl bg-zinc-900 border border-white/10"
                >
                  <option>Available</option>
                  <option>Pending</option>
                  <option>Sold</option>
                </select>
              </div>
            </div>

            <div className="mt-8">
              <div className="flex justify-between items-center">
                <label className="text-gray-400">Description</label>

                <button
                  type="button"
                  onClick={generateDescription}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-yellow-500 text-black"
                >
                  <Sparkles size={18} />
                  AI Generate
                </button>
              </div>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="6"
                className="w-full mt-3 p-4 rounded-2xl bg-zinc-900 border border-white/10"
              />
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
            <h2 className="text-xl font-bold mb-6">
              Property Gallery
            </h2>

            <label className="border-2 border-dashed border-white/20 rounded-3xl h-40 flex flex-col items-center justify-center cursor-pointer hover:border-yellow-500">
              <Upload size={40} className="text-yellow-500" />
              <p className="mt-4 text-gray-400">
                Upload multiple images
              </p>

              <input
                type="file"
                multiple
                className="hidden"
                accept="image/*"
                onChange={handleImageUpload}
              />
            </label>

            <div className="grid grid-cols-2 gap-4 mt-6">
              {images.map((img) => (
                <div key={img.id} className="relative">
                  <img
                    src={img.url}
                    className="w-full h-24 object-cover rounded-xl"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(img.id)}
                    className="absolute top-1 right-1 bg-black/70 p-1 rounded-full"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>

            <button
              type="submit"
              className="w-full mt-8 py-4 rounded-2xl bg-gradient-to-r from-yellow-700 to-yellow-500 text-black font-bold"
            >
              Publish Property
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}

function Input({ label, ...props }) {
  return (
    <div>
      <label className="block mb-2 text-gray-400">{label}</label>
      <input
        {...props}
        className="w-full p-4 rounded-2xl bg-zinc-900 border border-white/10"
      />
    </div>
  );
}

export default AddProperty;