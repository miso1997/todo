const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const todomodel = require('./models/todomodel');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://127.0.0.1:27017/todo')
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

app.post("/add", (req, res) => {
  const task = req.body.task;
  todomodel.create({ task })
    .then(result => res.json(result))
    .catch(err => res.json(err));
});

app.get("/get", (req, res) => {
  todomodel.find()
    .then(result => res.json(result))
    .catch(err => res.json(err));
});

app.delete("/delete/:id",(req,res)=>{
  const id= req.params.id;
  todomodel.findByIdAndDelete(id)
  .then(()=> res.json({success:true, message: "Task Deleted"}))
  .catch(err=> res.json({success:false, error:err}))
})

app.put("/update/:id",(req,res)=>{
  const id = req.params.id;
  const completed = req.body.completed;

  todomodel.findByIdAndUpdate(id,{completed})
  .then(()=> res.json({success:true,message:"Updated"}))
  .catch(err=> res.json({success:false, error:err}))
})

app.listen(PORT, () => {
  console.log(`App is running at http://localhost:${PORT}`);
});
