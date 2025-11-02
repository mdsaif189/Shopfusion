const mongoose = require("mongoose")

const CheckoutSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        require: [true, "User Id is Mendatory"]
    },

    orderStatus: {
        type: String,
        default: "Order is Placed"
    },
    paymentMode: {
        type: String,
        default: "COD"
    },
    paymentStatus: {
        type: String,
        default: "Pending"
    },
    subTotal: {
        type: Number,
        default: [true, "Subtotal Field is Mendatory"]
    },
    shipping: {
        type: Number,
        default: [true, "Shipping Field is Mendatory"]
    },
    total: {
        type: Number,
        default: [true, "Total Field is Mendatory"]
    },
    rppid: {
        type: Number,
        default: ""
    },

    products: []
}, { timestamp: true })

const Checkout = new mongoose.model("Checkout", CheckoutSchema)
module.exports = Checkout