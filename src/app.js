const express = require("express");
const morgan = require("morgan");
const helmet = require("helmet");
const cors = require("cors");
const compression = require("compression");
const companyRoutes = require("./routes/company.routes");
const errorHandler = require("./middleware/error");

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(compression());
if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

// Routes
app.use("/api/companies", companyRoutes);

// Error handler
app.use(errorHandler);

module.exports = app;
