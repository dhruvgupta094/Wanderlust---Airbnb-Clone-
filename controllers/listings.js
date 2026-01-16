const express = require('express');
const ExpressError = require("../utils/ExpressError.js");
const { listingSchema } = require("../schema.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, saveRedirectUrl, isOwner } = require("../middleware.js");
const listingController = require("../controllers/listings.js");




module.exports.index=async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
};

module.exports.renderNewForm=(req, res) => {
    res.render("listings/new.ejs");
};

module.exports.showListing=async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id)
        .populate('reviews')
        .populate({ path: 'reviews', populate: { path: 'author' } })
        .populate('owner');
    if (!listing) {
        req.flash("error", "there is no listing");
        return res.redirect("/listings");
    }
    console.log(listing);
    res.render("listings/show.ejs", { listing });
};


module.exports.updateListing=async (req, res) => {
    const { id } = req.params;
    
    await Listing.findByIdAndUpdate(id, req.body);
    req.flash('success', 'Listing Updated !');
    res.redirect(`/listings/${id}`);
};


module.exports.createListing=async (req, res) => {
    // if(!req.body.lisitng.description){
    //     throw new ExpressError(400,"description is missing");
    // }
    // if(!req.body.lisitng.title){
    //     throw new ExpressError(400,"title is missing");
    // }
    // if(!req.body.lisitng.location){
    //     throw new ExpressError(400,"location is missing");
    // }

    let result = listingSchema.validate(req.body, { abortEarly: false });
    console.log(result);
    if (result.error) {
        throw new ExpressError(400, result.error.details.map(el => el.message).join(', '));
    }
    const newListing = new Listing(req.body.listing);
    console.log(newListing);
    newListing.owner = req.user._id;
    await newListing.save();
    req.flash('success', 'Successfully made a new listing!');
    res.redirect(`/listings`);
};


module.exports.editListing=async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    console.log(listing);
    if (!listing) {
        req.flash("error", "there is no listing");
        return res.redirect("/listings");
    }
    res.render("listings/edit.ejs", { listing });
};


module.exports.deleteListing=async (req, res) => {
    const { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash('error', 'You deleted a Listing');
    res.redirect('/listings');
};


