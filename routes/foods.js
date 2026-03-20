const express = require("express");
const router = express.Router();
const { pool } = require("../db/connection");

/**
 * GET /api/foods
 * 获取所有已录入的食物列表
 */
router.get("/", async (req, res, next) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM foods ORDER BY id DESC");
    res.success(rows, "获取成功");
  } catch (error) {
    res.error(error.message, "500");
  }
});

/**
 * POST /api/foods
 * 添加一个新食物
 */
router.post("/", async (req, res, next) => {
  const { name, carbs, protein, fat } = req.body;

  if (
    name === undefined ||
    carbs === undefined ||
    protein === undefined ||
    fat === undefined
  ) {
    return res.error(
      "请提供完整的食物信息：name, carbs, protein, fat（营养单位为:克/100克食物）",
      "400",
    );
  }

  try {
    const [result] = await pool.execute(
      "INSERT INTO foods (name, carbs, protein, fat) VALUES (?, ?, ?, ?)",
      [name, carbs, protein, fat],
    );
    res.success(
      { id: result.insertId, name, carbs, protein, fat },
      "食物添加成功！",
    );
  } catch (error) {
    res.error(error.message, "500");
  }
});

module.exports = router;
