import express from "express";
import { dbs } from "./database/intialization_dbs.js";
import { channelInfo } from "./logging/logging.js";
import cors_config from "./config/cors_config.js";
import cors from "cors";
import helmet from "helmet";
import response from "./response/response.js";

const app = express();

//setting CORS
app.use(cors(cors_config.cors_options_config));
app.disable("x-powered-by");
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  res.setHeader("Content-Encoding", "gzip,brotli");
  res.setHeader("Connection", "Keep-Alive");
  res.setHeader("Cache-Control", "public, max-age=86400");
  res.setHeader("Keep-Alive", "timeout=10, max=200");
  next();
});

// use helmet
app.use(helmet());
app.set("trust proxy", 1);

app.use(
  "/files",
  express.static("uploads", {
    maxAge: "30d",
    etag: true,
  }),
);

// config router

app.get("/", (req, res) => {
  return response.success(res, 200, { message: "ok" });
});

// handling CORS error and global error
app.use((err, req, res, next) => {
  if (err.message === "Not allowed by CORS") {
    return response.error(res, 403, {
      message: "Access denied by server CORS policy.",
    });
  } else {
    return response.error(res, err.status || 500, {
      message: err.message || "Internal server error",
    });
  }
});

app.listen(process.env.PORT, () => {
  channelInfo.publish(`server running on the port ${process.env.PORT}`);
});

process.on("SIGINT", async () => {
  console.log("SIGINT received. Exiting...");
  await dbs.closed();
  process.exit(0);
});

process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err);
});

process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);
});
