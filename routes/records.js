const express = require("express");
const router = express.Router();
const { pool } = require("../db/connection");

/**
 * GET /api/records?date=YYYY-MM-DD
 * 查询某天的饮食记录，并计算全天总营养摄入
 */
router.get("/", async (req, res, next) => {
  const { date } = req.query;
  if (!date) {
    return res.error("请在URL中提供查询的日期：?date=YYYY-MM-DD", "400");
  }

  try {
    const querySQL = `
      SELECT 
        r.id as record_id, 
        r.record_date, 
        r.amount_grams, 
        f.id as food_id, 
        f.name as food_name,
        ROUND((f.carbs * r.amount_grams / 100), 2) as actual_carbs,
        ROUND((f.protein * r.amount_grams / 100), 2) as actual_protein,
        ROUND((f.fat * r.amount_grams / 100), 2) as actual_fat
      FROM diet_records r
      JOIN foods f ON r.food_id = f.id
      WHERE r.record_date = ?
      ORDER BY r.id DESC
    `;
    const [rows] = await pool.execute(querySQL, [date]);

    // 计算当天三大营养素总和
    let dailySum = { carbs: 0, protein: 0, fat: 0 };
    rows.forEach((item) => {
      dailySum.carbs += item.actual_carbs;
      dailySum.protein += item.actual_protein;
      dailySum.fat += item.actual_fat;
    });
    dailySum.carbs = Number(dailySum.carbs.toFixed(2));
    dailySum.protein = Number(dailySum.protein.toFixed(2));
    dailySum.fat = Number(dailySum.fat.toFixed(2));

    res.success({ date, daily_summary: dailySum, records: rows }, "获取成功");
  } catch (error) {
    res.error(error.message, "500");
  }
});

/**
 * POST /api/records
 * 添加一条饮食记录
 */
router.post("/", async (req, res, next) => {
  const { record_date, food_id, amount_grams } = req.body;

  if (!record_date || !food_id || !amount_grams) {
    return res.error(
      "请求体必须提供：record_date, food_id, amount_grams",
      "400",
    );
  }

  try {
    const [result] = await pool.execute(
      "INSERT INTO diet_records (record_date, food_id, amount_grams) VALUES (?, ?, ?)",
      [record_date, food_id, amount_grams],
    );
    res.success(
      { id: result.insertId, record_date, food_id, amount_grams },
      "记录添加成功！",
    );
  } catch (error) {
    res.error(error.message, "500");
  }
});

module.exports = router;
