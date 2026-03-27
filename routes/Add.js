const express = require('express')
const router = express.Router()
const Mydata = require("../model/schema");
var moment = require('moment');
const Add = require("../controllers/AddController");


console.log(typeof Add.Add_add_Get); // لازم يطبع "function"

// Get required modules
router.get("/user/add.html",Add.Add_add_Get);


router.post("/user/add.html",Add.Add_Post);

module.exports = router;