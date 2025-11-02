const mongoose = require("mongoose")

const WishlistSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        require: [true, "User Id is Mendatory"]
    },

    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        require: [true, "Product Id is Mendatory"]
    },
})

const Wishlist = new mongoose.model("Wishlist", WishlistSchema)
module.exports = Wishlist