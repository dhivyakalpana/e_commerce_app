import React from "react"
import { Routes, Route, Link } from "react-router-dom"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Product from "./pages/Product"
import Checkout from "./pages/Checkout"
import Orders from "./pages/Orders"
import { Toaster } from "react-hot-toast"



export default function App () {
  return (
    <div className ="min-h-screen bg-gray-50">
      <nav className = "bg-white shadow">
        <div className = "container mx-auto px-4 py-3 flex justify-between">
          <Link to = "/" className = "font-bold">Mern shop</Link>
          <div className = "space-x-4">
            <Link to = "/login">Login</Link>
            <Link to = "/register">Register</Link>
            <Link to = "/orders">Orders</Link>

          </div>

        </div>

      </nav>

      {/* <nav> -> Top navbar visible on all pages ->    
      Looks like :

        Mern SHOP                                    login register orders


        space-x-4 is the space between flex children space-x-4 defines the space between login register orders
        container mx-auto centers the content with max-width
      */}

      <main className = "container mx-auto px-4 py-6">
        <Routes>
          <Route path = "/" element = {<Home/> } />
          <Route path = "/login" element = {<Login/>} />
          <Route path = "/register" element = { <Register/>} />
          <Route path = "/product/:id" element = {<Product/>} />
          <Route path = "/checkout" element = {<Checkout/>} />
          <Route path = "/orders" element= {<Orders/>} />
        </Routes>
      </main>

      <Toaster/>
      </div>
  )
}

  