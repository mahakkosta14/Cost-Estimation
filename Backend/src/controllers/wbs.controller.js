const wbsModel=require('../models/wbs.model')
const projectModel=require("../models/project.model");


const newWbs=async(req,res)=>{
    try{
        const{name,projectId}=req.body;

    const wbs=new wbsModel({
        name,
        projectId
    })

    await wbs.save();
    res.status(200).json(wbs)
    }catch(err){
        res.status(500).json({error:err.message})
    }

}

module.exports={
    newWbs
}
