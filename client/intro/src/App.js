import React, { useState } from 'react'
import axios from 'axios'
const App = () => {
  const [username,setusername]=useState("");
  const [password,setpassword]=useState("");
  const handlesubmit=async(e)=>{
    e.preventDefault();
  try{
    await axios.post("http://localhost:9999/register",{
      username:username,
      password:password
    })
    alert("data is submited")
  }catch{
      alert("data is not submited")
  }
  }
  return (
    <div>
      <form onSubmit={handlesubmit}>
        username:<input type='text' value={username} onChange={(e)=>setusername(e.target.value)}></input>
        password:<input type='text' value={password} onChange={(e)=>setpassword(e.target.value)}></input>
        <button>submit</button>
      </form>
    </div>
  )
}
export default App
