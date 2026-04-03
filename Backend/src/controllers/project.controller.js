const projectModel=require("../models/project.model");
const User = require("../models/user.model");
const wbsModel=require('../models/wbs.model')

const newproject=async(req,res)=>{
    try{
       const user=await User.findById(req.user.userId);
       
        const{title,description}=req.body;
        const project=await projectModel.findOne({title});
      
        if(project) {
           return  res.status(400).json({ message: 'Project already exists' });
        }
        const newProject=new projectModel({
            title,
            description,
            author:req.user.userId
            });
        await newProject.save();
        res.status(200).json({message:newProject})
    }catch(err){
      console.log(err.message);
    }
}

const getAllProject= async(req,res)=>{
    try{
        const projects=await projectModel.find().populate("author","username")
        res.status(200).json(projects);
    }catch(err){
        res.status(500).json({message:"server error"})
    }
}


module.exports={
    newproject,
    getAllProject,
    
}