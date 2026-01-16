const Task = require("../models/Task");

const emitProjectProgress = async (projectId) => {
  const tasks = await Task.find({ project: projectId });
  const done = tasks.filter((t) => t.status === "done").length;
  const percent =
    tasks.length === 0 ? 0 : Math.round((done / tasks.length) * 100);

  global.io.emit("projectProgressUpdated", {
    projectId,
    percent,
  });
};

exports.createTask = async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json("Only admin can create task");
  }

  const task = await Task.create(req.body);

  global.io.to(req.body.project).emit("taskUpdated");
  await emitProjectProgress(req.body.project);

  res.json(task);
};

exports.getTasks = async (req, res) => {
  const tasks = await Task.find({ project: req.params.projectId });
  res.json(tasks);
};

exports.updateTask = async (req, res) => {
  const { status, order } = req.body;

  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { status, order },
    { new: true }
  );

  global.io.to(task.project.toString()).emit("taskUpdated");
  await emitProjectProgress(task.project.toString());

  res.json(task);
};

exports.updateTaskTitle = async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json("Only admin can update task");
  }

  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { title: req.body.title },
    { new: true }
  );

  global.io.to(task.project.toString()).emit("taskUpdated");
  res.json(task);
};

exports.deleteTask = async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json("Only admin can delete task");
  }

  const task = await Task.findById(req.params.id);
  await Task.findByIdAndDelete(req.params.id);

  global.io.to(task.project.toString()).emit("taskUpdated");
  res.json({ message: "Task deleted" });
};
