import { useEffect, useState } from "react";
import axios from "../api/axios";
import Board from "../components/Board";

function User() {
  const [project, setProject] = useState(null);

  useEffect(() => {
    axios.get("/projects/me").then((res) => setProject(res.data));
  }, []);

  if (!project) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-xl font-bold mb-4">{project.name}</h2>

      <Board projectId={project._id} isAdmin={false} />

      <button
        className="mt-6 px-4 py-2 bg-gray-300 rounded"
        onClick={() => {
          localStorage.clear();
          window.location.reload();
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default User;
