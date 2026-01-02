const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();
const connectToDB = require('./config/database');
connectToDB();

const session = require("express-session");
const flash = require("connect-flash");
const cookieParser = require('cookie-parser');
app.use(cookieParser());

const dataRouter = require('./routes/data.routes');
const userRouter = require('./routes/user.routes');

app.set('view engine','ejs');

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(
    session({
        secret:"saksham",
        resave:false,
        saveUninitialized:true
    })
);
app.use(flash());
app.use((req,res,next)=>{
    res.locals.success_msg = req.flash("success_msg") || [];
    res.locals.error_msg = req.flash("error_msg") || [];
    next();
})


app.use('/data',dataRouter);
app.use('/user',userRouter);


app.get('/',(req,res)=>{
    res.send('Welcome to the Home page');
});


app.listen(3000,()=>{
    console.log('Server is running on port 3000');
});