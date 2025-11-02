const MaincategoryRouter = require("express").Router()
const { verifyBuyer, verifyBoth } = require("../middleware/authentication")

const { maincategoryUploader } = require("../middleware/fileuploader")

const { createRecord, getRecord, getSingleRecord, updateRecord, deleteRecord, } = require("../controllers/MaincategoryController")

MaincategoryRouter.post("", verifyBuyer, maincategoryUploader.single("pic"), createRecord)
MaincategoryRouter.get("", getRecord)
MaincategoryRouter.get("/:_id", getSingleRecord)
MaincategoryRouter.put("/:_id", verifyBuyer, maincategoryUploader.single("pic"), updateRecord)
MaincategoryRouter.delete("/:_id", verifyBuyer, deleteRecord)

module.exports = MaincategoryRouter