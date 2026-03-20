const mysql = require("mysql2/promise");
// 智能识别当前环境：如果是生产模式加载 .env.production，否则加载 .env.development
const envFile =
  process.env.NODE_ENV === "production"
    ? ".env.production"
    : ".env.development";
require("dotenv").config({ path: envFile });

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "diet_tracker",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  // 如果连接的不是本地数据库，自动开启现代云数据库强制要求的 SSL / TLS 加密连接
  ...(process.env.DB_HOST &&
    process.env.DB_HOST !== "localhost" && {
      ssl: {
        minVersion: "TLSv1.2",
        rejectUnauthorized: true,
      },
    }),
});

module.exports = { pool };
