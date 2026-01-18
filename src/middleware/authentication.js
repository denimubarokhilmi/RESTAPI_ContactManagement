import jwt from "jsonwebtoken";
import response from "../../response/response.js";

function authMiddleware(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) return response.error(res, 401, { message: "Token required" });

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return response.error(res, 403, { message: "Invalid or expired token" });
    }
    req.user = user;
    next();
  });
}

export { authMiddleware };
