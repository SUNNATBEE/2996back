const express = require("express");
const router = express.Router();
const {create, getuser} = require("../controller/user.controller");

router.post("/create", create);

router.get("/getuser", getuser);

module.exports = router;