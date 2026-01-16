import { Draggable } from "@hello-pangea/dnd";
import axios from "../api/axios";

function Task({ task, index, isAdmin }) {
  const editTask = async () => {
    const newTitle = prompt("Edit task name", task.title);
    if (!newTitle) return;

    await axios.put(`/tasks/${task._id}/title`, {
      title: newTitle,
    });
  };

  const deleteTask = async () => {
    if (!window.confirm("Delete this task?")) return;
    await axios.delete(`/tasks/${task._id}`);
  };

  return (
    <Draggable draggableId={task._id} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className="bg-white rounded shadow p-2 mb-2 text-sm flex justify-between items-center"
        >
          <span>{task.title}</span>

          {isAdmin && (
            <div className="flex gap-1">
              <button
                className="text-xs px-2 bg-yellow-400 rounded"
                onClick={editTask}
              >
                Edit
              </button>
              <button
                className="text-xs px-2 bg-red-500 text-white rounded"
                onClick={deleteTask}
              >
                X
              </button>
            </div>
          )}
        </div>
      )}
    </Draggable>
  );
}

export default Task;
