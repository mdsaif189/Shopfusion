const mongoose = require("mongoose")

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        unique: true,
        required: [true, "Full Name is Mendatory"]
    },
    username: {
        type: String,
        unique: true,
        required: [true, "User Name is Mendatory"]
    },
    email: {
        type: String,
        unique: true,
        required: [true, "Email address is Mendatory"]
    },
    phone: {
        type: String,
        required: [true, "phone no. is Mendatory"]
    },
    password: {
        type: String,
        required: [true, "Password is Mendatory"]
    },
    role: {
        type: String,
        default: "Buyer"
    },
    address: {
        type: String,
        default: ""

    },
    pin: {
        type: String,
        default: ""

    },
    city: {
        type: String,
        default: ""

    },
    state: {
        type: String,
        default: ""

    },
    otp: {
        type: String,
        default: "-235456"

    },


    pic: {
        type: String,
        default: ""

    },

    active: {
        type: Boolean,
        default: true
    },
})

const User = new mongoose.model("User", UserSchema)
module.exports = User