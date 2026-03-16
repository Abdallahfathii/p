const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const articleSchema = new Schema({
  userNamee:String
});

const Mydata = mongoose.model("Mydataa", articleSchema);

// export the model
module.exports = Mydata;