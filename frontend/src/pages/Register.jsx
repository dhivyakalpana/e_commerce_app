import React, { useState } from "react"
import api from "../api/axios"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"

export default function Register () {
    const [ name, setName ] = useState ('')
    const [ email, setEmail ] = useState ('')
    const [password, setPassword ] = useState(' ')
    const nav = useNavigate ()



    const submit = async (e) => {
        e.preventDefault()
        try {

            const { data } = await api.post('/auth/register', {name, email,password})
            localStorage.setItem('token', data.token)
            toast.success('Registered');
            nav('/')

        }
        catch(err){
            toast.error (err.response ?.data.message || 'Register failed')


        }
    }

    return (<div className = "max-w-md mx-auto bg-white p-6 rounded shadow">
        <h2 className = "text-xl font-bold mb-4">Register</h2>
        <form onSubmit = { submit } className = "space-y-3">
            <input value = { name } onChange= {(e)=>setName(e.target.value) }  placeholder = "Name" className= "w-full p-2 border rounded"/>
            <input value ={email } onChange = {(e) => setEmail(e.target.value)} placeholder = "Email" className = "w-full p-2 border rounded"/>
            <input value = {password } onChange = {(e) => setPassword (e.target.value)} placeholder = "Password" type = "password" className = "w-full p-2 border rounded"/>
            <button className = "w-full bg-green-600 text-white p-2 rounded">Create Account</button>

        </form>

    </div>)
}