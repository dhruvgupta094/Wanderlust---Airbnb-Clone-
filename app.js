require('dotenv').config();

const dbUrl = process.env.DB_URL;
const port = process.env.PORT || 8080;
const sessionSecret = process.env.SECRET;






// const dbUrl = "mongodb+srv://dhruvgupta8077_db_user:dhruv123@cluster0.2h6cpdo.mongodb.net/?appName=Cluster0";
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const path = require('path');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');
const ExpressError=require("./utils/ExpressError.js");
const ListingRoutes=require("./routes/listing.js");
const ReviewRoutes=require("./routes/review.js");
const session = require('express-session');
const MongoStore = require('connect-mongo');
const flash= require('connect-flash');
const store =MongoStore.create({
    mongoUrl: dbUrl,
    crypto: {
        secret: sessionSecret
    },
    touchAfter: 24 * 3600, // time period in seconds
});

store.on("error", function(e){
    console.log("SESSION STORE ERROR", e);
});

const sessionConfig = {
    store: store,
    secret: sessionSecret,
    resave: false,
    saveUninitialized: true,
    cookie:{
        httpOnly:true,
        expires: Date.now() + 1000 * 60 * 60 * 24 * 7,
        maxAge: 1000 * 60 * 60 * 24 * 7
    }
};


const passport=require('passport');
const LocalStrategy=require('passport-local');
const User=require("./models/user.js");
const UserRoutes=require("./routes/user.js");
const { CallTracker } = require('assert');



app.use(methodOverride('_method'));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, "/public")));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));



app.use(session(sessionConfig));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());



async function main() {
  await mongoose.connect(dbUrl, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    family: 4
  });
}



main()
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch(err => console.error("❌ MongoDB connection error:", err));


//routes
app.get('/', (req, res) => {
    res.send("hello world");
});



app.use((req, res, next) => {
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    res.locals.currentUser = req.user;
    next();
});
app.get('/demouser', async (req, res) => {
    const user = new User({ 
        email: 'dhruv@gmail.com', 
        username: 'dhruv' });
    const registeredUser = await User.register(user, 'password123');
    res.send(registeredUser);
});

//listing routes
app.use("/listings",ListingRoutes);
app.use("/listings/:id/reviews",ReviewRoutes);
app.use("/",UserRoutes);


  



app.all(/.*/, (req, res, next) => {
    console.log(`[REQ] ${req.method} ${req.url}`);
    next(new ExpressError(404, "Page not found"));
});
app.use((err, req, res, next) => {
     console.log(`[ERROR] ${req.method} ${req.url}`);

    let {statusCode=500,message}=err;
    console.log(err);
    res.render("error.ejs",{statusCode,message});
});
app.listen(port, () => {
    console.log("server is running on port 8080");
});