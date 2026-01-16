import { useEffect, useState } from "react";
import axios from "../api/axios";
import Board from "../components/Board";
import socket from "../socket";

function Admin() {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);

  // form create
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [projectName, setProjectName] = useState("");

  /* ================= LOAD PROJECTS ================= */
  const loadProjects = async () => {
    const res = await axios.get("/projects/admin/all");
    setProjects(res.data);
  };

  useEffect(() => {
    loadProjects();

    socket.on("projectProgressUpdated", ({ projectId, percent }) => {
      setProjects((prev) =>
        prev.map((p) => (p._id === projectId ? { ...p, percent } : p))
      );
    });

    return () => socket.off("projectProgressUpdated");
  }, []);

  /* ================= CREATE USER + PROJECT ================= */
  const createUserAndProject = async () => {
    if (!name || !email || !password || !projectName) {
      alert("Please fill all fields");
      return;
    }

    try {
      const userRes = await axios.post("/users", {
        name,
        email,
        password,
      });

      await axios.post("/projects", {
        name: projectName,
        userId: userRes.data._id,
      });

      // reset form
      setName("");
      setEmail("");
      setPassword("");
      setProjectName("");

      loadProjects();
    } catch (err) {
      alert("Error creating user or project");
    }
  };

  /* ================= LOGOUT ================= */
  const logout = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* ===== HEADER ===== */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Admin Dashboard</h2>

        <button
          onClick={logout}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* ===== CREATE USER + PROJECT (CHỈ HIỆN KHI KHÔNG VIEW) ===== */}
      {!selectedProject && (
        <div className="bg-white shadow rounded p-4 mb-6">
          <h3 className="font-semibold mb-3">Create User + Project</h3>

          <div className="grid grid-cols-2 gap-3">
            <input
              className="border p-2 rounded"
              placeholder="User name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              className="border p-2 rounded"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              className="border p-2 rounded"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <input
              className="border p-2 rounded"
              placeholder="Project name"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
            />
          </div>

          <button
            onClick={createUserAndProject}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Create
          </button>
        </div>
      )}

      {/* ===== PROJECT LIST ===== */}
      {!selectedProject && (
        <div className="bg-white shadow rounded p-4">
          <h3 className="font-semibold mb-3">Project List</h3>

          {projects.map((p) => (
            <div
              key={p._id}
              className="flex justify-between items-center border-b py-2"
            >
              <div>
                <b>{p.name}</b> – {p.user.name}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">{p.percent}%</span>

                {/* VIEW */}
                <button
                  className="px-2 py-1 bg-gray-200 rounded"
                  onClick={() => setSelectedProject(p)}
                >
                  View
                </button>

                {/* EDIT PROJECT */}
                <button
                  className="px-2 py-1 bg-yellow-400 rounded"
                  onClick={async () => {
                    const newName = prompt("Edit project name", p.name);
                    if (!newName) return;

                    await axios.put(`/projects/${p._id}`, {
                      name: newName,
                    });

                    loadProjects();
                  }}
                >
                  Edit
                </button>

                {/* DELETE PROJECT */}
                <button
                  className="px-2 py-1 bg-red-500 text-white rounded"
                  onClick={async () => {
                    if (!window.confirm("Delete this project?")) return;

                    await axios.delete(`/projects/${p._id}`);
                    loadProjects();
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ===== PROJECT DETAIL ===== */}
      {selectedProject && (
        <div className="bg-white shadow rounded p-4 mt-6">
          <button
            className="mb-3 text-sm text-blue-600 hover:underline"
            onClick={() => setSelectedProject(null)}
          >
            ← Back to project list
          </button>

          <h3 className="text-lg font-semibold">{selectedProject.name}</h3>
          <p className="text-sm text-gray-600 mb-4">
            Assigned to: <b>{selectedProject.user.name}</b>
          </p>

          <Board projectId={selectedProject._id} isAdmin={true} />
        </div>
      )}
    </div>
  );
}

export default Admin;
