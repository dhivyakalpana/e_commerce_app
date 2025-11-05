import React , { useState } from "react"
import api from "../api/axios"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"


export default function Login() {
    const [ email , setEmail ] = useState (' ');
    const [ password, setPassword ] = useState ('')
    const nav = useNavigate()


    const submit = async (e) => {
        e.preventDefault()
        try {
            const { data } = await api.post ('/auth/login', { email, password})
            localStorage.setItem('token', data.token)
            toast.success('Logged in')
            nav('/')


        }
        catch(err){
            toast.error(err.response?.data?.message || "Login failed")

        }




    }



    return (<div className = "max-w-md mx-auto bg-white p-6 rounded shadow">
        <h2 className = "text-xl font-bold mb-4">Login</h2>
        <form onSubmit = { submit } className = "space-y-3">
            <input value = { email } onChange={ e => setEmail(e.target.value)} placeholder = "Email" className = "w-full p-2 border rounded" />
            <input value = { password } onChange ={e => setPassword(e.target.value)} placeholder = "Password"  type = "password" className = "w-full p-2 border rounded"/>
            <button className = "w-full bg-blue-600 text-white p-2 rounded">Sign In</button>
            

        </form>

    </div>)




}


// React , useState  is used to handle the input values