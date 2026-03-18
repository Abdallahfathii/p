const express = require("express");
const mongoose = require("mongoose");
const app = express();
const port = 3000;
app.use(express.urlencoded({ extended: true }));
const Mydata = require("./model/schema");
app.set("view engine", "ejs");
app.use(express.static("public"));

// GET request
app.get("/", (req, res) => {

  Mydata.find()
    .then((data) => {res.render("home", {arr: data}); })
   .catch((err) => {
    console.log(err);;
  })
   
  });





app.get("/user/add.html", (req, res) => {
  res.render("user/add");
});

app.get("/user/:id", (req, res) => {
    Mydata.findById(req.params.id)
    .then((data) => { res.render("user/view", { obj: data }); })
    .catch((err) => {
      console.log(err);
  })
  });

app.get("/user/view.html", (req, res) => {
  res.render("user/view", {});
});

app.get("/user/edit.html", (req, res) => {
  res.render("user/edit", {});
});

// Post request
app.post("/user/add.html", (req, res) => {
  const user = new Mydata(req.body);
  user
    .save()
    .then(() => {
      res.redirect("/");
    })
    .catch((err) => {
      console.log(err);
    });
});


mongoose
  .connect(
    "mongodb+srv://iifathii17_db_user:9oLHROXZY2vfbHIb@cluster0.p1lzwhs.mongodb.net/all-data?appName=Cluster0",
  )
  .then(() => {
    app.listen(port, () => {
      console.log(`http://localhost:${port}/`);
    });
  })

  .catch((err) => {
    console.log(err);
  });

app.post("/", (req, res) => {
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
});
