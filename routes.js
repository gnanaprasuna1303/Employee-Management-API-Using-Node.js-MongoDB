const express = require("express");
const router = express.Router();
const { CreateEmployee } = require("../controller/controller");
console.log("ROUTER FILE LOADED");
router.post("/sweet", (req, res) => {
  res.send("Route works!");
});
// Your real API route
router.post("/harsha-e", CreateEmployee);
module.exports = router;