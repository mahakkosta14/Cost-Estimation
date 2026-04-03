const {Router} = require('express');
const projectRouter=Router();
const projectController=require('../controllers/project.controller')
const authmiddleware = require('../middlewares/auth.middleware');


projectRouter.post('/new-project',authmiddleware,projectController.newproject);
projectRouter.get('/get-allprojects',authmiddleware,projectController.getAllProject);


module.exports =projectRouter;
