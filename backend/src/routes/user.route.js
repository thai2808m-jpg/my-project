const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const { createUser } = require("../controllers/user.controller");

router.post("/", auth, createUser);

module.exports = router;
