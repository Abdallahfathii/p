const express = require('express')
const router = express.Router()
const Mydata = require("../model/schema");
var moment = require('moment');
const Home = require("../controllers/HomeController");


console.log(typeof Home.Home); // لازم يطبع "function"



// GET request 
router.get("/", Home.Home_home_Get);

// post request
router.post("/", Home.Home_index_Post);

// Post request searching for firstname and lastname
router.post("/search", Home.Home_search_Post);


module.exports = router