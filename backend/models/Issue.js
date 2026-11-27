const mongoose= require("mongoose");
const IssueSchema = new mongoose.Schema({
  title:{
    type: String,
    required:true,

  },
  description:{
    type:String,
    required : true,

  },
  location: {
    type:String,
    required:true,
  },
  category:{
    type:String,
    required:true,
  },
  image:{
    type:String,
    required: [true, "Issue image is required"],
  },
  status:{
    type:String,
    enum:["Pending", "In Progress", "Under Review", "Resolved"],
default: "Pending"  },
reportedBy:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"User",
  required:true
}
},
  {
    timestamps: true,
  });
module.exports = mongoose.model("Issue", IssueSchema);