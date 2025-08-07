const express = require('express')
const app = express()
const cors = require('cors')

const productRouter = require("./router/productRouter")

const mongoose = require('mongoose')
app.use(express.json())
app.use(cors())

app.use("/list", productRouter)

const PORT = 8080
app.listen(PORT, () => {
    console.log(`Backend server started in port ${PORT}`)
})

// Connect back end with database
const uri = "mongodb+srv://manthiramoorthyk17:1234567890@cluster0.jv4qdo0.mongodb.net/SRM?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(uri)
    .then(() => console.log("Mongo db connected"))
    .catch((err) => console.error(err))