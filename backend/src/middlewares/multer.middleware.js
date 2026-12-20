import multer from "multer"
import {v4 as uuid} from "uuid"

const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, "./public/uploads")
    },
    filename: function(req, file, cb) {
        cb(null, uuid() + file.originalname)
    }
})

export const upload = multer({storage,
    limits: {
        fileSize: 104857600
    }
})