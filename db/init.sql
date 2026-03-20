-- 饮食记录项目数据库初始化脚本
-- 数据库：diet_tracker
-- 食物字典表（记录每种食物每 100g 的宏量营养素）
CREATE TABLE IF NOT EXISTS foods (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL COMMENT '食物名称',
  carbs FLOAT NOT NULL COMMENT '碳水化合物 (g/100g)',
  protein FLOAT NOT NULL COMMENT '蛋白质 (g/100g)',
  fat FLOAT NOT NULL COMMENT '脂肪 (g/100g)'
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;
-- 每日饮食记录表
CREATE TABLE IF NOT EXISTS diet_records (
  id INT AUTO_INCREMENT PRIMARY KEY,
  record_date DATE NOT NULL COMMENT '记录日期',
  food_id INT NOT NULL COMMENT '关联食物 ID',
  amount_grams INT NOT NULL COMMENT '食用量 (克)',
  FOREIGN KEY (food_id) REFERENCES foods(id) ON DELETE CASCADE
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;