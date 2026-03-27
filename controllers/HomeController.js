const Mydata = require("../model/schema");
var moment = require('moment');

const Home_home_Get = (req, res) => {

  Mydata.find()
    .then((data) => {res.render("home", {arr: data, moment: moment}); })
   .catch((err) => {
    console.log(err);;
  })
   
  };

  const Home_index_Post = (req, res) => {
  console.log(req.body);
  const mydata = new Mydata(req.body);
  mydata
    .save()
    .then(async () => {
      res.redirect("/index.html");
    })
    .catch(async (err) => {
      console.log(err);
    });
}

  const Home_search_Post =  (req, res) => {
  const searchText = req.body.searchText.trim()

  Mydata.find({ $or: [{ firstname: searchText }, { lastname: searchText }] })
    .then((result) => {
      console.log(result);
      res.render("user/search", { arr: result, moment: moment });
    })
    .catch((err) => {
      console.log(err);
    });
}

module.exports = {Home_home_Get, Home_search_Post , Home_index_Post};



