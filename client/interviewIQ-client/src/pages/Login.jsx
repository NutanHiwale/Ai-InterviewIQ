import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import './Login.css'

function Login() {

  const [userCredentials, setUserCredentials] = useState({ email: "", password: "" })

  const navigate = useNavigate()

  function handleChange(e) {
    const { name, value } = e.target


    const newCrdentials = { ...userCredentials }
    newCrdentials[name] = value

    setUserCredentials(newCrdentials)
  }

  async function login(e) {
    e.preventDefault()

    try {

      const data = await axios.post(`http://localhost:4000/auth/login`, userCredentials)

      console.log(data, 'user data')

      localStorage.setItem('token', data.data.token)
      localStorage.setItem('user', JSON.stringify(data.data.userDetails))
      navigate("/")


    } catch (err) {
      console.log(err, err.response)
      toast.error(err?.response?.data?.message)
    }

  }



  return (
    // <div>
    //   <form onSubmit={login}>

    //     <div>
    //       <label htmlFor="email"> Email </label>
    //       <input type="email" onChange={handleChange} required name='email' id='email' value={userCredentials.email} />
    //     </div>

    //     <div>
    //       <label htmlFor="password"> Password </label>
    //       <input type="password" onChange={handleChange} required name='password' id="password" value={userCredentials.password} />
    //     </div>

    //     <div>
    //       <input type="submit" value="Submit" />
    //     </div>
    //   </form>
    // </div>

    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <div className="logo-icon">AI</div>
          <h1>AIInterviewIQ</h1>
        </div>
        <div className="login-heading">
          <h2>Welcome Back!</h2>
          <p>Login to continue your interview journey</p>
        </div>
        <form onSubmit={login}>
          <div className="input-box">
            <label htmlFor="email">Email</label>
            <input type="email" onChange={handleChange} required name="email" id="email" value={userCredentials.email} placeholder="Enter your email" /> </div>
          <div className="input-box">
            <label htmlFor="password">Password</label>
            <input type="password" onChange={handleChange} required name="password" id="password" value={userCredentials.password} placeholder="Enter your password" /> </div>
          <button type="submit" className="login-btn"> Login </button>
        </form> <p className="login-footer"> Don't have an account?
          <span onClick={() => navigate("/signup")}> Sign Up </span>
        </p>
      </div>
    </div>

  )
}

export default Login