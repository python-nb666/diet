/**
 * 统一后端返回格式封装 (Express 全局中间件)
 */
const responseMiddleware = (req, res, next) => {
  // 注入：成功响应
  res.success = function (data = null, message = "操作成功") {
    res.json({
      code: "200",
      message: message,
      data: data,
    });
  };

  // 注入：错误/失败响应
  res.error = function (message = "操作失败", code = "400") {
    // 保护机制：确保提取的 HTTP status 是合法的 (400或500级别)，否则默认设为 400
    const httpStatus =
      Number(code) >= 400 && Number(code) < 600 ? Number(code) : 400;

    res.status(httpStatus).json({
      code: String(code),
      message: message,
      data: null,
    });
  };

  next();
};

// 不再直接覆盖 module.exports，而是作为对象的属性导出，方便以后这个文件里增加其他工具函数
module.exports = {
  responseMiddleware,
};
