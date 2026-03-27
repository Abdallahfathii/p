const Mydata = require("../model/schema");
var moment = require('moment');

const Add_add_Get = (req, res) => {
  res.render("user/add");
}


const Add_Post =  (req, res) => {
  Mydata
    .create(req.body)
    .then(() => {
      res.redirect("/");
    })
    .catch((err) => {
      console.log(err);
    });
}
module.exports = {Add_add_Get, Add_Post};