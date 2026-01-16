const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// routes
app.use("/api/auth", require("./routes/auth.route"));
app.use("/api/users", require("./routes/user.route"));
app.use("/api/projects", require("./routes/project.route"));
app.use("/api/tasks", require("./routes/task.route"));

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

const server = app.listen(process.env.PORT, () => {
  console.log("Server running on port " + process.env.PORT);
});

require("./socket")(server);
