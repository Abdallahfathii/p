const express = require("express");
const mongoose = require("mongoose");
const app = express();
const port = 3000;
app.use(express.urlencoded({ extended: true }));
const Mydata = require("./model/schema");
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  Mydata.find()
    .then((data) => {
      res.render("home", { Mytitle: "Home Page", arr: data });
    })
    .catch((err) => {
      console.log(err);
    });

 ;
    
});

app.get("/index.html", (req, res) => {
  res.send("all Is Good", { root: __dirname });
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
