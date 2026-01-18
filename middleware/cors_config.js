const whitelist = ["nama_domain"];
const cors_options_config = {
  origin: function (origin, callback) {
    if (process.env.NODE_ENV == "development") {
      return callback(null, true);
    }

    if (!origin || whitelist.indexOf(origin) !== -1) {
      return callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
    return;
  },
  optionsSuccessStatus: 200,
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  maxAge: 86400,
  allowedHeaders: ["Content-Type", "Authorization"],
};

export default {
  cors_options_config,
};
