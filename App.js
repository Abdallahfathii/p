const express = require("express");
const mongoose = require("mongoose");
const app = express();
const port = 3000;
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use(express.static("public"));
var methodOverride = require('method-override')
app.use(methodOverride('_method'));
const HomeRoutes = require('./routes/Home');
const AddRoutes = require('./routes/Add');
const EditRoutes = require('./routes/edit');
const ViewRoutes = require('./routes/view');
const Mydata = require("./model/schema");




app.use(HomeRoutes);
app.use(AddRoutes);
app.use(EditRoutes);
app.use(ViewRoutes);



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


