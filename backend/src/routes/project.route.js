const router = require("express").Router();
const auth = require("../middleware/auth.middleware");

const {
  createProject,
  getMyProject,
  getAllProjectsForAdmin,
  updateProject,
  deleteProject,
} = require("../controllers/project.controller");

router.post("/", auth, createProject);
router.get("/me", auth, getMyProject);
router.get("/admin/all", auth, getAllProjectsForAdmin);
router.put("/:id", auth, updateProject);
router.delete("/:id", auth, deleteProject);

module.exports = router;
