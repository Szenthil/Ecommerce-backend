const express = require('express')
const router = express.Router()
const product = require('./../product')

router.get("/", async (req, res) => {
    const result = await product.find()
    res.send(result)
})

router.post("/", async (req, res) => {
    try {
        console.log("post is")
        const title = req.body.title

        const existingProduct = await product.findOne({ "title": title })
        if (existingProduct == null) {
            const result = await product.insertOne(req.body)
            res.send(result)
        } else {
            res.status(500)
            res.send("Product already exists")
        }
    }catch(e) {
        console.log(e)
        res.status(400)
    }
})

router.put("/", async (req, res) => {
    const title = req.body.title
    const result = await product.findOneAndUpdate(
        { "title": title },
        req.body
    )
    res.send(result)
})

router.delete("/", async (req, res) => {
    const title = req.body.title
    const result = await product.deleteOne({ title: title })
    res.send(result)
})

module.exports = router