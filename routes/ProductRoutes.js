const ProductRouter = require("express").Router()
const { verifyBuyer, verifyBoth } = require("../middleware/authentication")
const { productUploader } = require("../middleware/fileuploader")

const { createRecord, getRecord, getSingleRecord, updateRecord, deleteRecord, } = require("../controllers/ProductController")

ProductRouter.post("", verifyBuyer, productUploader.array("pic"), createRecord)
ProductRouter.get("", getRecord)
ProductRouter.get("/:_id", getSingleRecord)
ProductRouter.put("/:_id", verifyBoth, productUploader.array("pic"), updateRecord)
ProductRouter.delete("/:_id", verifyBuyer, deleteRecord)

module.exports = ProductRouter