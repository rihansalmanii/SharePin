import {Router} from "express"
import { upload } from "../middlewares/multer.middleware.js"
import { recieveFile, uploadFile } from "../controllers/transfer.controller.js"

const router = Router()

router.route("/upload").post(upload.single("file"), uploadFile)
router.route("/receive").post(recieveFile)


export default router