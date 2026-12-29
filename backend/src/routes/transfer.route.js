import {Router} from "express"
import { upload } from "../middlewares/multer.middleware.js"
import { autoDeleteExpiredConnection, deleteConnection, recieveFile, uploadFile } from "../controllers/transfer.controller.js"

const router = Router()

router.route("/upload").post(upload.single("file"), uploadFile)
router.route("/receive").post(recieveFile)
router.route("/delete-connection/:code").post(autoDeleteExpiredConnection)
router.route("/delete/:code").post(deleteConnection)


export default router