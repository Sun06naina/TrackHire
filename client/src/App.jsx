
import { useEffect, useState } from "react";

import {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication
} from "./services/api";

import { exportApplicationsToCSV } from "./utils/exportCSV";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import "./App.css";

const initialForm = {
  company: "",
  role: "",
  location: "",
  package: "",
  status: "Applied",
  appliedDate: new Date().toISOString().slice(0, 10),
  jobLink: "",
  notes: ""
};

function App() {
  const [applications, setApplications] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Fetch applications from the backend
  const fetchApplications = async () => {
    try {
      const response = await getApplications();

      const data = response.data.data;
      setApplications(Array.isArray(data) ? data : []);
      setError("");
    } catch (err) {
      setError("Could not load applications. Check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value
    }));
  };

  // Add or update an application
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!form.company.trim()) {
      alert("Please enter the company name.");
      return;
    }

    if (!form.role.trim()) {
      alert("Please enter the job role.");
      return;
    }

    const packageValue =
      form.package === "" ? 0 : Number(form.package);

    if (!Number.isFinite(packageValue) || packageValue < 0) {
      alert("Please enter a valid non-negative package.");
      return;
    }

    const applicationData = {
      ...form,
      company: form.company.trim(),
      role: form.role.trim(),
      package: packageValue
    };

    // Save the application
    try {
      if (editingId) {
        await updateApplication(editingId, applicationData);
        alert("Application updated successfully!");
      } else {
        await createApplication(applicationData);
        alert("Application added successfully!");
      }

      setForm({
        ...initialForm,
        appliedDate: new Date().toISOString().slice(0, 10)
      });

      setEditingId(null);
      setShowForm(false);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save application. Please try again."
      );
      return;
    }

    // Refresh the application list separately
    await fetchApplications();
  };

  // Edit application
  const handleEdit = (app) => {
    setForm({
      company: app.company || "",
      role: app.role || "",
      location: app.location || "",
      package: app.package ?? "",
      status: app.status || "Applied",
      appliedDate: app.appliedDate
        ? new Date(app.appliedDate).toISOString().slice(0, 10)
        : "",
      jobLink: app.jobLink || "",
      notes: app.notes || ""
    });

    setEditingId(app._id);
    setShowForm(true);
    setError("");
  };

  // Cancel form
  const handleCancel = () => {
    setForm({
      ...initialForm,
      appliedDate: new Date().toISOString().slice(0, 10)
    });

    setEditingId(null);
    setShowForm(false);
    setError("");
  };

  // Delete application
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this application?")) {
      return;
    }

    setError("");

    try {
      await deleteApplication(id);
      await fetchApplications();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete application."
      );
    }
  };

  // Count applications by status
  const countStatus = (status) =>
    applications.filter(
      (app) => (app?.status || "Applied") === status
    ).length;

  // Search and filter applications
  const filteredApplications = applications.filter((app) => {
    const search = searchTerm.toLowerCase();

    const company = String(app?.company || "").toLowerCase();
    const role = String(app?.role || "").toLowerCase();
    const location = String(app?.location || "").toLowerCase();
    const status = app?.status || "Applied";

    const matchesSearch =
      company.includes(search) ||
      role.includes(search) ||
      location.includes(search);

    const matchesStatus =
      statusFilter === "All" || status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Chart data
  const chartData = ["Applied", "Interview", "Selected", "Rejected"].map(
    (status) => ({
      status,
      count: countStatus(status)
    })
  );

  return (
    <div className="app-container">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">
          TrackHire<span>.</span>
        </h2>

        <p className="menu-label">MENU</p>

        <div className="menu-item active">
          ▦ &nbsp; Dashboard
        </div>

        <div className="menu-item">
          ▤ &nbsp; Applications
        </div>

        <div className="sidebar-bottom">
          <h3>Your career journey</h3>
          <p>
            Stay organized. Every application brings you closer
            to your dream job.
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        <header className="topbar">
          <div>
            <p className="breadcrumb">Workspace / Dashboard</p>
            <h1>Dashboard</h1>
            <p className="subtitle">
              Track and manage all your job applications.
            </p>
          </div>

          <div className="profile">
            <div className="avatar">S</div>
            <span>My Workspace</span>
          </div>
        </header>

        {error && (
          <p className="error-message">{error}</p>
        )}

        {/* Statistics */}
        <section className="stats-grid">
          {[
            ["Total Applications", applications.length],
            ["Applied", countStatus("Applied")],
            ["Interviews", countStatus("Interview")],
            ["Selected", countStatus("Selected")],
            ["Rejected", countStatus("Rejected")]
          ].map(([label, value]) => (
            <div className="stat-card" key={label}>
              <p>{label}</p>
              <h2>{value}</h2>
            </div>
          ))}
        </section>

        {/* Application Chart */}
        <section className="chart-section">
          <h2>Application Overview</h2>
          <p>Track your application progress by status.</p>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="status" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar
                  dataKey="count"
                  fill="#7161e8"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Applications Section */}
        <section className="applications-section">

          <div className="section-header">
            <div>
              <h2>My Applications</h2>
              <p>
                Manage and monitor your job application progress.
              </p>
            </div>

            {/* Export and Add Buttons */}
            <div className="header-actions">

              <button
                className="export-btn"
                onClick={() => exportApplicationsToCSV(applications)}
              >
                ↓ Export CSV
              </button>

              <button
                className="refresh-btn"
                onClick={() => {
                  if (showForm) {
                    handleCancel();
                  } else {
                    setForm({
                      ...initialForm,
                      appliedDate: new Date().toISOString().slice(0, 10)
                    });
                    setEditingId(null);
                    setError("");
                    setShowForm(true);
                  }
                }}
              >
                {showForm ? "Close Form" : "+ Add Application"}
              </button>

            </div>
          </div>

          {/* Add / Edit Form */}
          {showForm && (
            <form
              className="application-form"
              onSubmit={handleSubmit}
            >
              <h3>
                {editingId ? "Edit Application" : "Add New Application"}
              </h3>

              <div className="form-grid">

                <input
                  type="text"
                  name="company"
                  placeholder="Company name *"
                  value={form.company}
                  onChange={handleChange}
                  required
                />

                <input
                  type="text"
                  name="role"
                  placeholder="Job role *"
                  value={form.role}
                  onChange={handleChange}
                  required
                />

                <input
                  type="text"
                  name="location"
                  placeholder="Location"
                  value={form.location}
                  onChange={handleChange}
                />

                <input
                  type="number"
                  name="package"
                  min="0"
                  placeholder="Package (LPA)"
                  value={form.package}
                  onChange={handleChange}
                />

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option value="Applied">Applied</option>
                  <option value="Interview">Interview</option>
                  <option value="Selected">Selected</option>
                  <option value="Rejected">Rejected</option>
                </select>

                <input
                  type="date"
                  name="appliedDate"
                  value={form.appliedDate}
                  onChange={handleChange}
                />

                <input
                  type="url"
                  name="jobLink"
                  placeholder="Job link"
                  value={form.jobLink}
                  onChange={handleChange}
                />

                <input
                  type="text"
                  name="notes"
                  placeholder="Notes"
                  value={form.notes}
                  onChange={handleChange}
                />

              </div>

              <button type="submit" className="refresh-btn">
                {editingId ? "Update Application" : "Save Application"}
              </button>

              <button
                type="button"
                className="delete-btn"
                onClick={handleCancel}
                style={{ marginLeft: "10px" }}
              >
                Cancel
              </button>
            </form>
          )}

          {/* Search and Filter */}
          <div className="filter-section">

            <input
              type="text"
              className="search-input"
              placeholder="Search company, role or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              className="filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>

          </div>

          {/* Applications Table */}
          {loading ? (
            <p className="empty-message">
              Loading applications...
            </p>
          ) : filteredApplications.length === 0 ? (
            <div className="empty-message">
              <h3>No matching applications</h3>
              <p>Try changing your search or status filter.</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Job Role</th>
                    <th>Location</th>
                    <th>Package</th>
                    <th>Applied Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredApplications.map((app) => {
                    const status = app?.status || "Applied";

                    return (
                      <tr key={app._id}>
                        <td>{app.company || "-"}</td>
                        <td>{app.role || "-"}</td>
                        <td>{app.location || "-"}</td>
                        <td>{app.package ?? 0} LPA</td>
                        <td>
                          {app.appliedDate
                            ? new Date(app.appliedDate).toLocaleDateString()
                            : "-"}
                        </td>
                        <td>
                          <span className={`status ${status.toLowerCase()}`}>
                            {status}
                          </span>
                        </td>
                        <td>
                          <button
                            className="edit-btn"
                            onClick={() => handleEdit(app)}
                          >
                            Edit
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(app._id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          <p className="results-count">
            Showing {filteredApplications.length} of {applications.length} applications
          </p>

        </section>
      </main>
    </div>
  );
}

export default App;
