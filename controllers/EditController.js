const Mydata = require("../model/schema");
var moment = require('moment');


const Edit_edit_Get = (req, res) => {
  Mydata.findById(req.params.id)
    .then((data) => { res.render("user/edit", { obj: data }); })
    .catch((err) => {
      console.log(err);
    })
}

const Edit_Put = (req, res) => {
  Mydata.updateOne({ _id: req.params.id }, req.body)
    .then((result) => {
      res.redirect("/");
    })
    .catch((err) => {
      console.log(err);
    });
}

const Edit_Delete = (req, res) => {
  Mydata.deleteOne({_id: req.params.id})
    .then((result) => {
      res.redirect("/");
      console.log(result)
    })
    .catch((err) => {
      console.log(err);
    });
}


module.exports = { Edit_edit_Get, Edit_Put, Edit_Delete };