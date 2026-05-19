import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "node:crypto";
import { channelError } from "../logging/logging.js";

const hashedPassword = async (password) => {
  try {
    return await bcrypt.hash(password, 10);
  } catch (error) {
    channelError.publish(error);
    throw error;
  }
};

const comparePassword = async (str_password, hashed_password) => {
  try {
    await bcrypt.compare(str_password, hashed_password);
  } catch (error) {
    channelError.publish(error);
    throw error;
  }
};

const generateJWTToken = async (payload) => {
  try {
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "3h",
    });
    return token;
  } catch (error) {
    channelError.publish(error);
    throw error;
  }
};

const generateRandomId = (length = 10) => {
  return crypto.randomBytes(length).toString("hex");
};

const formatCurrency = (angka) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka);
};

const formateDate = (tanggal) => {
  const opsi = { year: "numeric", month: "long", day: "numeric" };
  return new Date(tanggal).toLocaleDateString("id-ID", opsi);
};

export default {
  hashedPassword,
  comparePassword,
  generateJWTToken,
  generateRandomId,
  formatCurrency,
  formateDate,
};
