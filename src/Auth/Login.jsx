import React, { useState } from 'react'

const Login = ({Data}) => {
  const [email,setemail] = useState('')
  const [password,setpassword] = useState('')
  function handleLogin(event){
    event.preventDefault()
    console.log(email,password)
    Data(email,password)
  }
  return (
    <div style={{height:"100vh",width:"100%"}}>
    <div style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
      <div style={{height:"400px",width:"400px",border:"2px solid black",display:"flex",justifyContent:"center",alignItems:"center",borderRadius:"2rem"}}>
        <form action="" onSubmit={(event)=>handleLogin(event)} >
          <label >Name</label>
          <input value={email} onChange={(event)=>setemail(event.target.value)} type="email" placeholder='Enter Email' name='email' />
          <br />
          <br />
          <label htmlFor="">Password</label>
          <input  value={password} onChange={(event)=>setpassword(event.target.value)} type="password" placeholder='Enter Password' name='password' />
          <br />
          <br />
          <button>Log In</button>
        </form>
      </div>
    </div>
    </div>
  )
}

export default Login