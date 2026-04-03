const mongoose =require('mongoose')

const wbsSchema= new mongoose.Schema({
name:{
    type:String,
    required:true
},
projectId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Project",
    required:true
}
})

module.exports=mongoose.model("wbs",wbsSchema);