const mongoose = require("mongoose")

const CartSchema = new mongoose.Schema({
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

    qty: {
        type: Number,
        required: [true, "Qty is Mendatory"]
    },

    total: {
        type: Number,
        required: [true, "Price is Mendatory"]
    },
})

const Cart = new mongoose.model("Cart", CartSchema)
module.exports = Cart