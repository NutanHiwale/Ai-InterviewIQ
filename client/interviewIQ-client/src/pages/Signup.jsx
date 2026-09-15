import axios from 'axios'
import React from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'
import './Signup.css'

function Signup() {

    const [formValues,setFormValues] = useState({name : "", email :"", dob : '', phone : "", password : "", confirmPassword : ""})
   
    const navigate = useNavigate()
   
    function updateFormData(e){

        const {name,value} = e.target

        console.log(name,value)



        // Create a new object copy formValues 
        const updatedFormValues = {...formValues}


        updatedFormValues[name] = value


        if(name == "phone" && value.length > 10){
            console.log("wrong number format")
            return
        }


        setFormValues(updatedFormValues)



    }


    async function signUp(e){
        e.preventDefault()

        if(formValues.password !== formValues.confirmPassword) {
            toast("Password does not match",{
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                transition: "Bounce",

            })
            return
        }



        const body = {
            name : formValues.name,
            email : formValues.email,
            dob : formValues.dob,
            phone : formValues.phone,
            password : formValues.password
        }

        try{
            const data =  await axios.post("https://ai-interviewiq-server.onrender.com/auth/signup",body)
            console.log(data,' data from signup')

            navigate("/login")
            

        }catch(err){
            // console.log(err.message,err,err.response.data.message,"error message")
            toast.error(err.response.data.message, {theme : "dark"})
        }


    }

   
    // return (
    //     <div className='h-screen flex justify-center flex-col items-center'>
    //         <form className='flex gap-3 flex-col' onSubmit={signUp} >
    //             <div>
    //                 <label htmlFor="name"> Name </label>
    //                 <input className='border-1' type="text" value={formValues.name}  required name='name' id='name'  onChange={updateFormData} />
    //             </div>
    //             <div>
    //                 <label htmlFor="email"> Email </label>
    //                 <input className='border-1' type="email" name='email' id='email' required onChange={updateFormData}  />
    //             </div>
    //             <div>
    //                 <label htmlFor="dob"> Dob </label>
    //                 <input className='border-1' type="date" name='dob' id='dob'  onChange={updateFormData}  />
    //             </div>  <div>
    //                 <label htmlFor="phone"> Phone </label>
    //                 <input className='border-1' type="text" name='phone' required value={formValues.phone} id='phone'  onChange={updateFormData}  />
    //             </div>
    //             <div>
    //                 <label htmlFor="password"> Password </label>
    //                 <input className='border-1' type="password" name='password' required id='password' onChange={updateFormData}  />
    //             </div>
    //             <div>
    //                 <label htmlFor="confirmPassword"> Confirm Password </label>
    //                 <input className='border-1' type="password" name='confirmPassword' required id='confirmPassword' onChange={updateFormData}  />
    //             </div>


    //             <div>
    //                 <input type="submit" value="Submit" />
    //             </div>
    //         </form>

    //         <Link to="/login">Login</Link>


    //     </div>
    // )

return (
    <div className="signup-page">

        <div className="signup-card">

            {/* Logo */}
            <div className="signup-logo">
                <div className="signup-logo-icon">AI</div>
                <h1>AIInterviewIQ</h1>
            </div>

            {/* Heading */}
            <div className="signup-heading">
                <h2>Create Account</h2>
                <p>Start your AI-powered interview journey</p>
            </div>

            <form onSubmit={signUp}>

                {/* Name */}
                <div className="signup-input-box">
                    <label htmlFor="name">Name</label>

                    <input
                        type="text"
                        value={formValues.name}
                        required
                        name="name"
                        id="name"
                        onChange={updateFormData}
                        placeholder="Enter your name"
                    />
                </div>

                {/* Email */}
                <div className="signup-input-box">
                    <label htmlFor="email">Email</label>

                    <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        value={formValues.email}
                        onChange={updateFormData}
                        placeholder="Enter your email"
                    />
                </div>

                {/* Date of Birth */}
                <div className="signup-input-box">
                    <label htmlFor="dob">Date of Birth</label>

                    <input
                        type="date"
                        name="dob"
                        id="dob"
                        onChange={updateFormData}
                        value={formValues.dob}
                    />
                </div>

                {/* Phone */}
                <div className="signup-input-box">
                    <label htmlFor="phone">Phone</label>

                    <input
                        type="text"
                        name="phone"
                        required
                        value={formValues.phone}
                        id="phone"
                        onChange={updateFormData}
                        placeholder="Enter your phone number"
                    />
                </div>

                {/* Password */}
                <div className="signup-input-box">
                    <label htmlFor="password">Password</label>

                    <input
                        type="password"
                        name="password"
                        required
                        id="password"
                        value={formValues.password}
                        onChange={updateFormData}
                        placeholder="Create a password"
                    />
                </div>

                {/* Confirm Password */}
                <div className="signup-input-box">
                    <label htmlFor="confirmPassword">
                        Confirm Password
                    </label>

                    <input
                        type="password"
                        name="confirmPassword"
                        required
                        id="confirmPassword"
                        value={formValues.confirmPassword}
                        onChange={updateFormData}
                        placeholder="Confirm your password"
                    />
                </div>

                {/* Submit */}
                <button type="submit" className="signup-btn">
                    Create Account
                </button>

            </form>

            {/* Login */}
            <p className="signup-footer">
                Already have an account?
                <Link to="/login"> Login</Link>
            </p>

        </div>

    </div>
)


}

export default Signup