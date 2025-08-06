const mongoose = require ('mongoose')
const todoschema= new mongoose.Schema({
    task:String,
    completed:{
        type: Boolean,
        default: false
    }
})

const todomodel = mongoose.model("todos",todoschema)
module.exports= todomodel
