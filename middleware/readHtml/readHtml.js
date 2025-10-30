const { createPath } = require("../../helpers/createPath");

const fs = require("fs").promises;

const readHtml = (req, res, next) => {
  fs.readFile(createPath("html", "error.html"))
    .then((data) => {
      req.html = data;
      next();
    })
    .catch((err) => res.send(err));
};

module.exports.readHtml = readHtml;
