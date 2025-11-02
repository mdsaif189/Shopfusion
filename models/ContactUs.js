const mongoose = require("mongoose")

const contactUsSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is Mendatory"]
    },
    email: {
        type: String,
        required: [true, "Email is Mendatory"]
    },
    phone: {
        type: String,
        required: [true, "Phone is Mendatory"]
    },
    subject: {
        type: String,
        required: [true, "Subject is Mendatory"]
    },
    message: {
        type: String,
        required: [true, "Message is Mendatory"]
    },

    active: {
        type: Boolean,
        default: true,
    }
}, { timestamps: true })

const contactUs = new mongoose.model("contactUs", contactUsSchema)
module.exports = contactUs