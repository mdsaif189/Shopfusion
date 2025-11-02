const WishlistRouter = require("express").Router()


const { createRecord, getRecord, getSingleRecord, deleteRecord, } = require("../controllers/WishlistController")

WishlistRouter.post("", createRecord)
WishlistRouter.get("/:userid", getRecord)
WishlistRouter.get("/single/:_id", getSingleRecord)
WishlistRouter.delete("/:_id", deleteRecord)

module.exports = WishlistRouter