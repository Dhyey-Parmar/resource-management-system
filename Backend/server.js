require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const resourceTypeRoutes = require("./routes/resourceTypeRoutes");
const buildingRoutes = require("./routes/buildingRoutes");
const resourceRoutes = require("./routes/resourceRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const maintenanceRoutes = require("./routes/maintenanceRoutes");
const storageRoutes = require("./routes/storageRoutes");
const facilitiesRoutes = require("./routes/facilitiesRoutes");
const cupboardRoutes = require("./routes/cupboardRoutes");
const shelfRoutes = require("./routes/shelfRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/resource-types", resourceTypeRoutes);
app.use("/api/buildings", buildingRoutes);
app.use("/api/resources", resourceRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/maintenance", maintenanceRoutes);
app.use("/api/storage", storageRoutes);
app.use("/api/facilities", facilitiesRoutes);
app.use("/api/cupboards", cupboardRoutes);
app.use("/api/shelves", shelfRoutes);



app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});

