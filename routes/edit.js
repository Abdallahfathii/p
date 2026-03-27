const express = require('express')
const router = express.Router()
const Mydata = require("../model/schema");
var moment = require('moment');
const Edit = require("../controllers/EditController");



// Get required modules
router.get("/edit/:id",Edit.Edit_edit_Get);

// Delete and Update routes
router.delete("/edit/:id",Edit.Edit_Delete);

router.put("/edit/:id",Edit.Edit_Put);

module.exports = router;