import express from "express";
import { dbs } from "./src/database/intialization.js";
import { channelInfo } from "./src/logging/logging.js";
import cors_config from "./src/config/cors_config.js";
import cors from "cors";
import helmet from "helmet";
import response from "./src/response/response.js";
import router from "./src/routes/router.js";
import helper from "./src/helper/helper.js";
import { createServer } from "node:http";

const app = express();
const server = createServer(app);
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

// handle image
app.use(
  "/files",
  express.static("uploads", {
    maxAge: "30d",
    etag: true,
  })
);

// for generate request_id
app.use((req, res, next) => {
  const request_id = helper.generateRandomId(10);
  req.request_id = request_id;
  next();
});

// config router
app.use(router);

// handling CORS error and global error
app.use((err, req, res, _next) => {
  if (err.message === "Not allowed by CORS") {
    return response.error(
      res,
      403,
      {
        message: "Access denied by server CORS policy.",
      },
      req.request_id
    );
  } else {
    return response.error(
      res,
      err.status || 500,
      {
        message: err.message || "Internal server error",
      },
      req.request_id
    );
  }
});

server.listen(process.env.PORT, () => {
  channelInfo.publish({
    msg: `server running on the port ${process.env.PORT}`,
    request_id: "",
  });
  console.log(`server running on the port ${process.env.PORT}`);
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
