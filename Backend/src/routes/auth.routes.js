const {Router} = require('express');
const authRouter = Router();
const authcontroller = require('../controllers/auth.controller');
const authmiddleware = require('../middlewares/auth.middleware');




// authRouter.post('/signup', authcontroller.registerUser);
authRouter.post('/signup', (req, res) => {
  console.log("Signup route hit");
  authcontroller.registerUser(req, res);
});
authRouter.post('/login', authcontroller.loginUser);
authRouter.get('/logout', authcontroller.logoutUser);
authRouter.get('/get-me', authmiddleware, authcontroller.getmecontroller);



module.exports = authRouter;
   


