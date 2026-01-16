const mongoose = require('mongoose');
const Schema=mongoose.Schema;
const Review=require("./review.js");
const listingSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    image: {
        type: String,
        default: "https://pixabay.com/photos/cat-kitten-pet-young-cat-animal-7529439/",
        set: (v) => v === "" ? "https://pixabay.com/photos/cat-kitten-pet-young-cat-animal-7529439/" : v,
    },
    price: Number,
    location: String,
    country: String,
    reviews:[
        {
            type:Schema.Types.ObjectId,
            ref:"Review"
        },
    ],
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User"
    },
});
module.exports = mongoose.model('Listing', listingSchema);


listingSchema.post('findOneAndDelete', async (listing) => {
    if (listing) {
        await Review.deleteMany({ _id: { $in: listing.reviews } });
    }
}); 