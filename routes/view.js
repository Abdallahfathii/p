
const express = require('express')
const router = express.Router()
const Mydata = require("../model/schema");
var moment = require('moment');
const views = require("../controllers/ViewsController");


// Get required modules
router.get("/user/view.html", views.views_view_Get);

router.get("/view/:id", views.view_view_Get);

module.exports = router;