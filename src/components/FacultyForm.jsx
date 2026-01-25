import { useState } from "react";
import { createFaculty, updateFaculty } from "../api/faculty";

export default function FacultyForm({ faculty, departments, onClose, onSave }) {
  // If faculty is passed, we're editing; otherwise creating
  const isEditing = !!faculty;

  // Form state - initialize with existing data if editing
  const [firstName, setFirstName] = useState(faculty?.first_name || "");
  const [lastName, setLastName] = useState(faculty?.last_name || "");
  const [title, setTitle] = useState(faculty?.title || "");
  const [bio, setBio] = useState(faculty?.bio || "");
  const [departmentId, setDepartmentId] = useState(faculty?.department_id || "");
  const [profileImage, setProfileImage] = useState(faculty?.profile_image || "");
  const [email, setEmail] = useState(faculty?.contact_info?.email || "");
  const [phone, setPhone] = useState(faculty?.contact_info?.phone || "");
  const [officeLocation, setOfficeLocation] = useState(faculty?.contact_info?.office_location || "");
  const [websiteUrl, setWebsiteUrl] = useState(faculty?.contact_info?.website_url || "");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!firstName.trim() || !lastName.trim()) {
      setError("First name and last name are required");
      return;
    }

    const data = {
      first_name: firstName.trim(),
      last_name: lastName.trim(),
      title: title.trim(),
      bio: bio.trim(),
      department_id: departmentId ? Number(departmentId) : null,
      profile_image: profileImage.trim(),
      contact_info: {
        email: email.trim(),
        phone: phone.trim(),
        office_location: officeLocation.trim(),
        website_url: websiteUrl.trim(),
      },
    };

    try {
      setLoading(true);
      if (isEditing) {
        await updateFaculty(faculty.id, data);
      } else {
        await createFaculty(data);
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
          {isEditing ? "Edit Faculty" : "Add Faculty"}
        </h2>

        {error && (
          <p style={{ color: "red", background: "#ffecec", padding: 8, borderRadius: 4 }}>
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <label style={{ display: "grid", gap: 4 }}>
              <span>First Name *</span>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                disabled={loading}
                style={{ padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
              />
            </label>

            <label style={{ display: "grid", gap: 4 }}>
              <span>Last Name *</span>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                disabled={loading}
                style={{ padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
              />
            </label>
          </div>

          <label style={{ display: "grid", gap: 4 }}>
            <span>Title</span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={loading}
              placeholder="e.g., Professor, Associate Professor"
              style={{ padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
            />
          </label>

          <label style={{ display: "grid", gap: 4 }}>
            <span>Department</span>
            <select
              value={departmentId}
              onChange={(e) => setDepartmentId(e.target.value)}
              disabled={loading}
              style={{ padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
            >
              <option value="">-- Select Department --</option>
              {departments.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.name}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: "grid", gap: 4 }}>
            <span>Bio</span>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              disabled={loading}
              rows={3}
              style={{ padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
            />
          </label>

          <label style={{ display: "grid", gap: 4 }}>
            <span>Profile Image URL</span>
            <input
              type="text"
              value={profileImage}
              onChange={(e) => setProfileImage(e.target.value)}
              disabled={loading}
              placeholder="https://example.com/photo.jpg"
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

              <label style={{ display: "grid", gap: 4 }}>
                <span>Website URL</span>
                <input
                  type="text"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  disabled={loading}
                  placeholder="https://example.com"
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
