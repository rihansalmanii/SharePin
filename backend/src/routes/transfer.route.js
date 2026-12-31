import {Router} from "express"
import { upload } from "../middlewares/multer.middleware.js"
import { autoDeleteExpiredConnection, deleteConnection, getTransferStatus, recieveFile, uploadFile } from "../controllers/transfer.controller.js"

const router = Router()

router.route("/upload").post(upload.single("file"), uploadFile)
router.route("/receive").post(recieveFile)

router.route("/delete-connection/:code").post(autoDeleteExpiredConnection)
router.route("/delete/:code").post(deleteConnection)

router.route("/get-status/:code").get(getTransferStatus)


export default router