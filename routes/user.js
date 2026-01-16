const express=require('express');
const router=express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js");
const {reviewSchema} =require("../schema.js");
const { route } = require('./listing.js');
const User=require("../models/user.js");
const passport=require('passport');
const {isLoggedIn, saveRedirectUrl}=require("../middleware.js");
const userController=require("../controllers/user.js");
const user = require('../models/user.js');


router.get('/signup',userController.renderSignupForm);


router.post('/signup',wrapAsync(userController.signupPost));


router.get('/login', userController.renderLoginForm);


router.post('/login',
    saveRedirectUrl, 
    passport.authenticate('local',{failureFlash:true,failureRedirect:'/login'}), 
    userController.loginPost);

router.get('/logout',userController.logoutGet);


module.exports=router;