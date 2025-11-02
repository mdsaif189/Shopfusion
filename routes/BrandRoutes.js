const BrandRouter = require("express").Router()
const { verifyBuyer, } = require("../middleware/authentication")
const { brandUploader } = require("../middleware/fileuploader")

const { createRecord, getRecord, getSingleRecord, updateRecord, deleteRecord, } = require("../controllers/BrandController")

BrandRouter.post("", verifyBuyer, brandUploader.single("pic"), createRecord)
BrandRouter.get("", getRecord)
BrandRouter.get("/:_id", getSingleRecord)
BrandRouter.put("/:_id", verifyBuyer, brandUploader.single("pic"), updateRecord)
BrandRouter.delete("/:_id", verifyBuyer, deleteRecord)

module.exports = BrandRouter