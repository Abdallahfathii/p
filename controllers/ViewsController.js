const Mydata = require("../model/schema");
var moment = require('moment');



const views_view_Get = (req, res) => {
  res.render("user/view", {});
}


const view_view_Get =  (req, res) => {
    Mydata.findById(req.params.id)
    .then((data) => { res.render("user/view", { obj: data , moment: moment}); })
    .catch((err) => {
      console.log(err);
  })
  }


module.exports = { views_view_Get, view_view_Get };