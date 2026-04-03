const express = require('express');
const app = express();
const cors=require('cors');
const cookieParser = require('cookie-parser');
const authRouter = require('./routes/auth.routes');
const projectRouter=require('./routes/project.routes')
const wbsRouter=require('./routes/wbs.router')

//middlewares
app.use(cookieParser());
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
app.use(express.json());


app.use('/', authRouter);
console.log("Auth routes mounted");
app.use('/',projectRouter);
app.use('/', wbsRouter)

module.exports = app;