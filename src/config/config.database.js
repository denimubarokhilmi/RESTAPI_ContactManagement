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
    channelInfo.publish("connected to mysql");
    return poolInstance;
  } catch (error) {
    channelError.publish(`Failed to create MySQL pool: ${error}`);
    throw error;
  }
};

const closePool = async () => {
  try {
    if (poolInstance) {
      await poolInstance.end();
      poolInstance = null;
      channelInfo.publish("MySQL closed");
      return;
    }
  } catch (error) {
    throw error;
  }
};

const pool = getPool();

export { pool, closePool };
