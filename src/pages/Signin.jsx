import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import { useMutation } from '@tanstack/react-query'
import { signinAccount } from "../api/mock.js"
import './Signin.css';

export default function Signin(){
  const [input, setInput] = useState({ username: '', email: '', password: '' })
  const navigate = useNavigate()

  const { mutate } = useMutation({
    mutationFn: ({ username, email, password }) => signinAccount({ username, email, password }),
    onSuccess: (res) => {
      toast(res.message)
      localStorage.setItem("authToken", res.token)
      navigate('/')
      setInput({ username: '', email: '', password: '' })
    },
    onError: (err) => {
      const message = err?.response?.data?.message || 'Something went wrong.'
      toast(message)
    },
  })

  return (
    <div className='signin-container'>
      <div className='signin-form-wrapper'>
        <h1 className='signin-title'>Sign in to your Account</h1>
        <div className="signin-form">
          <p className='signin-label'>Username</p>
          <input 
            type="text" 
            placeholder='Username' 
            className="signin-input" 
            value={input.username} 
            onChange={(e)=>setInput(prev=>({...prev, username:e.target.value}))} 
            name="username" 
          />
          {/* Repeat for other inputs */}
          <button 
            onClick={()=>mutate(input)} 
            className="signin-button"
          >
            Sign in
          </button>
          <p 
            onClick={()=>navigate('/signup')} 
            className="signin-link"
          >
            Create an account? Sign up
          </p>
        </div>
      </div>
    </div>
  )
}
