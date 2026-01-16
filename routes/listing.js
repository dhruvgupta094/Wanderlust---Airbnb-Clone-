const express = require('express');
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { listingSchema } = require("../schema.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, saveRedirectUrl, isOwner } = require("../middleware.js");
const listingController = require("../controllers/listings.js");


router.route('/')
    .get(wrapAsync(listingController.index))
    .post(isLoggedIn, wrapAsync(listingController.createListing)); //create route to create new listing



//new route to show form to create new listing
router.get('/new', isLoggedIn, listingController.renderNewForm);


router.route('/:id')
    .get(wrapAsync(listingController.showListing))
    .put(isLoggedIn, isOwner, wrapAsync(listingController.updateListing))//update route to update a listing
    .delete(isLoggedIn, isOwner, wrapAsync(listingController.deleteListing));//delete route to delete a listing


//edit route to show form to edit a listing
router.get('/:id/edit', 
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.editListing));


module.exports = router;