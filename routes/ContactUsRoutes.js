const ContactUsRouter = require("express").Router()
const { verifyBuyer } = require("../middleware/authentication")



const { createRecord, getRecord, getSingleRecord, deleteRecord, updateRecord, } = require("../controllers/ContactUsController")

ContactUsRouter.post("", createRecord)
ContactUsRouter.get("", verifyBuyer, getRecord)
ContactUsRouter.get("/:_id", verifyBuyer, getSingleRecord)
ContactUsRouter.put("/:_id", verifyBuyer, updateRecord)
ContactUsRouter.delete("/:_id", verifyBuyer, deleteRecord)

module.exports = ContactUsRouter