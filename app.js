var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");

var foodsRouter = require("./routes/foods"); // 引入食物字典路由
var recordsRouter = require("./routes/records"); // 引入饮食记录路由

var app = express();

// 挂载全局响应格式化中间件 (res.success / res.error)
const { responseMiddleware } = require("./utils/response");
app.use(responseMiddleware);

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "jade");

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.use("/api/foods", foodsRouter); // 挂载添加/查询食物的接口
app.use("/api/records", recordsRouter); // 挂载记录饮食的接口

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render("error");
});

module.exports = app;
