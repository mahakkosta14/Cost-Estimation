const {Router}=require('express')
const wbsRouter=Router();
const wbsController=require('../controllers/wbs.controller')


wbsRouter.post('/new-wbs',wbsController.newWbs)

module.exports= wbsRouter;
