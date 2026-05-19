import mysql from "mysql2/promise";
import { channelError, channelInfo } from "../logging/logging.js";

let poolInstance = null;

const getPool = () => {
  if (poolInstance) {
    return poolInstance;
  }
  try {
    poolInstance = mysql.createPool({
      host: process.env.hostDbs,
      port: process.env.portDbs,
      user: process.env.userDbs,
      password: process.env.passwordDbs,
      database: process.env.databases,
      waitForConnections: true,
      connectionLimit: 10,
    });
    channelInfo.publish({
      msg: "Connected To Mysql",
      request_id: "",
    });
    return poolInstance;
  } catch (error) {
    channelError.publish({
      msg: `Failed to create MySQL pool: ${error}`,
      request_id: "",
    });
    throw error;
  }
};

const closePool = async () => {
  try {
    if (poolInstance) {
      await poolInstance.end();
      poolInstance = null;
      channelInfo.publish({
        msg: "Mysql Closed",
        request_id: "",
      });
      return;
    }
  } catch (error) {
    channelError.publish({
      msg: error,
      request_id: "",
    });
  }
};

const pool = getPool();

export { pool, closePool };
