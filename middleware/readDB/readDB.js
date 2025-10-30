const { createPath } = require("../../helpers/createPath");
const path = require('path')
const fs = require("fs").promises;

const readDb = (req, res, next) => {
  fs.readFile(path.join(__dirname, "..",'..', "db", "users.json"), "utf8")
    .then((data) => {
      const users = JSON.parse(data);
      req.users = users;
      next();
    })
    .catch((err) => {
      res.send(err);
    });
};

module.exports.readDb = readDb;
