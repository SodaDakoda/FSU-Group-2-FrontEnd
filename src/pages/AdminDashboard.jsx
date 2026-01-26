import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { clearAdminToken } from "../api/admin";
import { fetchDepartments, deleteDepartment } from "../api/departments";
import { fetchFaculty, deleteFaculty } from "../api/faculty";
import DepartmentForm from "../components/DepartmentForm";
import FacultyForm from "../components/FacultyForm";

export default function AdminDashboard() {
  const navigate = useNavigate();

  // State for storing data
  const [departments, setDepartments] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // State for editing/creating departments
  const [editingDept, setEditingDept] = useState(null);
  const [creatingDept, setCreatingDept] = useState(false);

  // State for editing/creating faculty
  const [editingFaculty, setEditingFaculty] = useState(null);
  const [creatingFaculty, setCreatingFaculty] = useState(false);

  // Fetch data when component loads
  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      setLoading(true);
      const [deptData, facData] = await Promise.all([
        fetchDepartments(),
        fetchFaculty(),
      ]);
      setDepartments(deptData);
      setFaculty(facData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    clearAdminToken();
    navigate("/admin/login");
  }

  async function handleDeleteDepartment(id) {
    if (!window.confirm("Delete this department?")) return;
    try {
      await deleteDepartment(id);
      loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeleteFaculty(id) {
    if (!window.confirm("Delete this faculty member?")) return;
    try {
      await deleteFaculty(id);
      loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  // Close department form
  function closeDeptForm() {
    setCreatingDept(false);
    setEditingDept(null);
  }

  // Close faculty form
  function closeFacultyForm() {
    setCreatingFaculty(false);
    setEditingFaculty(null);
  }

  // After saving, close form and refresh data
  function handleDeptSave() {
    closeDeptForm();
    loadData();
  }

  function handleFacultySave() {
    closeFacultyForm();
    loadData();
  }

  return (
    <div>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Admin Dashboard</h1>
        <button onClick={handleLogout}>Logout</button>
      </div>

      {/* Error message */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Department Form Modal */}
      {(creatingDept || editingDept) && (
        <DepartmentForm
          department={editingDept}
          onClose={closeDeptForm}
          onSave={handleDeptSave}
        />
      )}

      {/* Faculty Form Modal */}
      {(creatingFaculty || editingFaculty) && (
        <FacultyForm
          faculty={editingFaculty}
          departments={departments}
          onClose={closeFacultyForm}
          onSave={handleFacultySave}
        />
      )}

      {/* Loading state */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          {/* Departments Section */}
          <section style={{ marginBottom: 32 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <h2>Departments</h2>
              <button onClick={() => setCreatingDept(true)}>+ Add Department</button>
            </div>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {departments.map((dept) => (
                <li
                  key={dept.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "8px 0",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  <span style={{ flex: 1 }}>{dept.name}</span>
                  <button onClick={() => setEditingDept(dept)}>Edit</button>
                  <button onClick={() => handleDeleteDepartment(dept.id)}>Delete</button>
                </li>
              ))}
            </ul>
          </section>

          {/* Faculty Section */}
          <section>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <h2>Faculty</h2>
              <button onClick={() => setCreatingFaculty(true)}>+ Add Faculty</button>
            </div>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {faculty.map((fac) => (
                <li
                  key={fac.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "8px 0",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  <span style={{ flex: 1 }}>{fac.name}</span>
                  <button onClick={() => setEditingFaculty(fac)}>Edit</button>
                  <button onClick={() => handleDeleteFaculty(fac.id)}>Delete</button>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </div>
  );
}
