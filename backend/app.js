import express from "express"
import uploadRouter from "./src/routes/transfer.route.js"
import cors from "cors"

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded())

app.use("/api", uploadRouter)

export {app}