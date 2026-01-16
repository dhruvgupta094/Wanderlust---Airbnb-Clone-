const User=require("../models/user.js");


module.exports.renderSignupForm = (req,res)=>{
    res.render("users/signup.ejs");
};



module.exports.signupPost=async(req,res)=>{
    try{
        let {username, password, email}=req.body;
        const user=new User({username,email});
        const registeredUser=await User.register(user,password);
        req.login(registeredUser,err=>{
            if(err){
                return next(err);
            }
            req.flash('success','welcome to wanderlust');
            console.log(registeredUser);
            res.redirect('/listings');
        });
    }catch(e){
        req.flash('error',e.message);
        res.redirect('/signup');
    }

};



module.exports.renderLoginForm=(req,res)=>{
        res.render("users/login.ejs");
    };



module.exports.loginPost=(req,res)=>{
    req.flash('success','welcome back!');
    const redirectUrl=res.locals.redirectUrl || '/listings';
    res.redirect(redirectUrl);
};


module.exports.logoutGet=(req,res)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash('success','goodbye!');
        res.redirect('/listings');
    });
};