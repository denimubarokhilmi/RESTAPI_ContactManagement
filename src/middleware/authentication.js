import jwt from "jsonwebtoken";
import response from "../response/response.js";
import { channelError } from "../logging/logging.js";
function authMiddleware(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    channelError.publish({
      msg: "Token Required",
      request_id: req.request_id,
    });
    return response.error(
      res,
      401,
      { message: "Token required" },
      req.request_id
    );
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      channelError.publish({
        msg: "Invalid or expired token",
        request_id: req.request_id,
      });
      return response.error(
        res,
        403,
        { message: "Invalid or expired token" },
        req.request_id
      );
    }
    req.user = user;
    next();
  });
}

export { authMiddleware };
