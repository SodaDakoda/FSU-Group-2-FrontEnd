import { useState } from "react";
import { createDepartment, updateDepartment } from "../api/departments";

export default function DepartmentForm({ department, onClose, onSave }) {
  // If department is passed, we're editing; otherwise creating
  const isEditing = !!department;

  // Form state - initialize with existing data if editing
  const [name, setName] = useState(department?.name || "");
  const [description, setDescription] = useState(department?.description || "");
  const [bannerImage, setBannerImage] = useState(department?.banner_image || "");
  const [email, setEmail] = useState(department?.contact_info?.email || "");
  const [phone, setPhone] = useState(department?.contact_info?.phone || "");
  const [officeLocation, setOfficeLocation] = useState(department?.contact_info?.office_location || "");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Name is required");
      return;
    }

    const data = {
      name: name.trim(),
      description: description.trim(),
      banner_image: bannerImage.trim(),
      contact_info: {
        email: email.trim(),
        phone: phone.trim(),
        office_location: officeLocation.trim(),
      },
    };

    try {
      setLoading(true);
      if (isEditing) {
        await updateDepartment(department.id, data);
      } else {
        await createDepartment(data);
      }
      onSave();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          background: "white",
          padding: 24,
          borderRadius: 8,
          width: "100%",
          maxWidth: 500,
          maxHeight: "90vh",
          overflow: "auto",
        }}
      >
        <h2 style={{ marginTop: 0 }}>
          {isEditing ? "Edit Department" : "Add Department"}
        </h2>

        {error && (
          <p style={{ color: "red", background: "#ffecec", padding: 8, borderRadius: 4 }}>
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
          <label style={{ display: "grid", gap: 4 }}>
            <span>Name *</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={loading}
              style={{ padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
            />
          </label>

          <label style={{ display: "grid", gap: 4 }}>
            <span>Description</span>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={loading}
              rows={3}
              style={{ padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
            />
          </label>

          <label style={{ display: "grid", gap: 4 }}>
            <span>Banner Image URL</span>
            <input
              type="text"
              value={bannerImage}
              onChange={(e) => setBannerImage(e.target.value)}
              disabled={loading}
              placeholder="https://example.com/image.jpg"
              style={{ padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
            />
          </label>

          <fieldset style={{ border: "1px solid #ddd", padding: 12, borderRadius: 4 }}>
            <legend>Contact Info</legend>

            <div style={{ display: "grid", gap: 12 }}>
              <label style={{ display: "grid", gap: 4 }}>
                <span>Email</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  style={{ padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
                />
              </label>

              <label style={{ display: "grid", gap: 4 }}>
                <span>Phone</span>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  disabled={loading}
                  style={{ padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
                />
              </label>

              <label style={{ display: "grid", gap: 4 }}>
                <span>Office Location</span>
                <input
                  type="text"
                  value={officeLocation}
                  onChange={(e) => setOfficeLocation(e.target.value)}
                  disabled={loading}
                  style={{ padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
                />
              </label>
            </div>
          </fieldset>

          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 8 }}>
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              style={{ padding: "8px 16px", borderRadius: 4, border: "1px solid #ccc", cursor: "pointer" }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: "8px 16px",
                borderRadius: 4,
                border: "none",
                background: "#007bff",
                color: "white",
                cursor: "pointer",
              }}
            >
              {loading ? "Saving..." : isEditing ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
