const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const {
  createTask,
  getTasks,
  updateTask,
  updateTaskTitle,
  deleteTask,
} = require("../controllers/task.controller");

router.post("/", auth, createTask);
router.get("/:projectId", auth, getTasks);
router.put("/:id", auth, updateTask);
router.put("/:id/title", auth, updateTaskTitle);
router.delete("/:id", auth, deleteTask);

module.exports = router;
