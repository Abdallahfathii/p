const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const customerSchema = new Schema({
  firstname: String,
  lastname: String,
  email: String,
  phone: String,
  Age: String,
  country: String,
  gender: String,
},{ timestamps: true }
);

const Customer = mongoose.model("customer", customerSchema);

// export the model
module.exports = Customer;