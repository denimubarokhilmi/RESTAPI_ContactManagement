import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "node:crypto";
import { channelError } from "../logging/logging.js";

const hashed_password = async (password) => {
  try {
    return await bcrypt.hash(password, 10);
  } catch (error) {
    channelError.publish(error);
    throw error;
  }
};

const compare_password = async (str_password, hashed_password) => {
  try {
    await bcrypt.compare(str_password, hashed_password);
  } catch (error) {
    channelError.publish(error);
    throw error;
  }
};

const generate_token = async (payload) => {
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

const generate_id = (panjang = 8) => {
  return crypto.randomBytes(panjang).toString("hex");
};

const format_currency = (angka) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka);
};

const format_date = (tanggal) => {
  const opsi = { year: "numeric", month: "long", day: "numeric" };
  return new Date(tanggal).toLocaleDateString("id-ID", opsi);
};

export default {
  hashed_password,
  compare_password,
  generate_token,
  generate_id,
  format_currency,
  format_date,
};
