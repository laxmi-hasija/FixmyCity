const mongoose =require("mongoose");
const UserSchema= new mongoose.Schema(
  {
    name:{
      type:String,
      required:true,
      trim:true
    },
    email:{
      type:String,
      required:true,
      trim:true,
      lowercase:true,
      unique:true,

    },
    password:{
      type:String,
      trim:true
    },
    role:{
      type:String,
      enum:["citizen", "admin", "Citizen", "Admin"],
      default:"citizen"
    },
    status:{
      type:String,
      enum:["Active", "Blocked", "active", "blocked"],
      default:"Active"
    }},
 { timestamps:true,
  }
);
module.exports= mongoose.model("User", UserSchema);