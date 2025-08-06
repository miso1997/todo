import React from 'react'
import { useState } from 'react'
import axios from 'axios' 

const Create = () => {
  const [Task, setTask]=useState()

  const handleclick=()=>{
    axios.post('http://localhost:3000/add',{task:Task})
    .then(result=>console.log(result))
    .catch(err=> console.log(err))
  }
 


  return (
    <div className='create-form'>
      <input type="text" name='' id='' placeholder='Enter Task Here' onChange={(e)=>setTask(e.target.value)}/>
      <button type='button' onClick={handleclick}>Add</button>
    </div>
  )
}

export default Create;
