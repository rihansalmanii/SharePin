import express from "express"
import uploadRouter from "./src/routes/transfer.route.js"

const app = express()

app.use(express.json())
app.use(express.urlencoded())

app.use("/api", uploadRouter)

export {app}