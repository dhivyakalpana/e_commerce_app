import React, { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import api from "../api/axios"
import { io } from "socket.io-client"


export default function Product() {
    const { id } = useParams()
    const [ product, setProduct ] = useState (null);
    const [ status, setStatus ] = useState (' ')


    useEffect (() => {
        const fetch = async () => {
            const { data } = await api.get (`/products/${id}`)
            setProduct (data)
        }
        fetch ()

        // socket for order updates

        const socket = io(import.meta.env.VITE_SOCKET_URL || "http://localhost:5000")
        socket.on('connect', () => console.log ('socket connected'))
        socket.on ('orderUpdated', (d) => {
            //handle if product's order updated- Listen for updates from server
            setStatus(d.status)
        })

         // when leave the product page, connection should close
        return () =>{
            socket.disconnect();
        }
        
    }, [id])

    if (!product){
        return <div>Loading...</div>
    }

    return (<div className = "bg-white p-6 round shadow">
        <h1 className = "text-2xl font-bold">{product.name }</h1>
        <p>₹{product.price}</p>
        <p className = "mt-4">{product.description}</p>
        <p className = "mt-2">Status from socket : {status}</p>

    </div>)
}