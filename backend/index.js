const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const userRoutes = require("./routes/userRoutes");
const itemRoutes = require("./routes/itemRoutes");

const app = express();
const PORT = 5000;


app.use(express.json());
app.use(cors());


app.use("/api/users", userRoutes);
app.use("/api/items", itemRoutes);

mongoose.connect("mongodb://127.0.0.1:27017/ecommerceDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log("MongoDB Connected: Local Compass");
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
})
.catch((error) => {
  console.error(" MongoDB Connection Failed:", error.message);
  process.exit(1);
});
