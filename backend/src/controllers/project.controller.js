const Project = require("../models/Project");
const Task = require("../models/Task");

exports.createProject = async (req, res) => {
  const { name, userId } = req.body;

  const project = await Project.create({
    name,
    user: userId,
  });

  res.json(project);
};

exports.getMyProject = async (req, res) => {
  const project = await Project.findOne({ user: req.user.id });
  res.json(project);
};

exports.getAllProjectsForAdmin = async (req, res) => {
  const projects = await Project.find().populate("user", "name email");

  const result = await Promise.all(
    projects.map(async (p) => {
      const tasks = await Task.find({ project: p._id });
      const done = tasks.filter((t) => t.status === "done").length;
      const percent =
        tasks.length === 0 ? 0 : Math.round((done / tasks.length) * 100);

      return {
        _id: p._id,
        name: p.name,
        user: p.user,
        percent,
      };
    })
  );

  res.json(result);
};
exports.updateProject = async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json("Only admin can update project");
  }

  const project = await Project.findByIdAndUpdate(
    req.params.id,
    { name: req.body.name },
    { new: true }
  );

  res.json(project);
};

exports.deleteProject = async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json("Only admin can delete project");
  }

  await Project.findByIdAndDelete(req.params.id);
  await Task.deleteMany({ project: req.params.id });

  res.json({ message: "Project deleted" });
};
