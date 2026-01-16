import { useEffect, useState } from "react";
import axios from "../api/axios";
import Column from "./Column";
import socket from "../socket";
import { DragDropContext } from "@hello-pangea/dnd";

const statuses = ["todo", "inprogress", "done"];

function Board({ projectId, isAdmin }) {
  const [tasks, setTasks] = useState([]);

  const loadTasks = async () => {
    const res = await axios.get(`/tasks/${projectId}`);
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
    socket.emit("joinProject", projectId);
    socket.on("taskUpdated", loadTasks);

    return () => socket.off("taskUpdated");
  }, [projectId]);

  const onDragEnd = async (result) => {
    if (!result.destination) return;

    const { draggableId, destination } = result;

    await axios.put(`/tasks/${draggableId}`, {
      status: destination.droppableId,
      order: destination.index,
    });
  };

  const done = tasks.filter((t) => t.status === "done").length;
  const percent =
    tasks.length === 0 ? 0 : Math.round((done / tasks.length) * 100);

  return (
    <div>
      <p className="mb-4 text-sm text-gray-600">
        Progress: <span className="font-semibold">{percent}%</span>
      </p>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-4">
          {statuses.map((status) => (
            <Column
              key={status}
              status={status}
              tasks={tasks
                .filter((t) => t.status === status)
                .sort((a, b) => a.order - b.order)}
              projectId={projectId}
              isAdmin={isAdmin}
            />
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}

export default Board;
