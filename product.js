const mongoose = require('mongoose')

const product = new mongoose.Schema(
    {
        title: { type: String },
        description: { type: String },
        thumbnail: { type: String }
    }
)

module.exports = mongoose.model('products', product)