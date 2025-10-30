const path = require("path");

const createPath = (...arg) =>
  path.join(__dirname, "..", arg.join().replaceAll(",", "/"));

module.exports.createPath = createPath