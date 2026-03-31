const mongoose = require("mongoose");

const connectDB = async () => {
  console.log(process.env.DB_CONNECTION_SECRET);
  // await mongoose.connect(process.env.DB_CONNECTION_SECRET);
  await mongoose.connect("mongodb+srv://awaisabdullah99_db_user:Techloyce@streambox.nglxj4p.mongodb.net/meetcoders");
};

module.exports = connectDB;
