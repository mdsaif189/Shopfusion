const NewsletterRouter = require("express").Router()
const { verifyBuyer } = require("../middleware/authentication")


const { createRecord, getRecord, getSingleRecord, deleteRecord, updateRecord, } = require("../controllers/NewsletterController")

NewsletterRouter.post("", createRecord)
NewsletterRouter.get("", verifyBuyer, getRecord)
NewsletterRouter.get("/:_id", verifyBuyer, getSingleRecord)
NewsletterRouter.put("/:_id", verifyBuyer, updateRecord)
NewsletterRouter.delete("/:_id", verifyBuyer, deleteRecord)

module.exports = NewsletterRouter