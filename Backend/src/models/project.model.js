const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Project name is required'],
        unique: true
    },
    description: {
        type: String,
        required: false
    },
    author:
        {
            type :mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true
        }
    ,
    createdAt: {
        type: Date,
        default: Date.now
    },
  
});

const Project = mongoose.model('Project', projectSchema);

module.exports = Project;