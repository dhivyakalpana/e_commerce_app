import React , { useEffect, useState } from "react"
import api from "../api/axios"

export default function Orders () {
    const [ orders, setOrders] = useState ([])
    useEffect (() => {
        const fetch = async () => {
            // you need to implement the GET/Orders (for current user) on server
            const { data } = await api.get ('/orders/myorders')
            setOrders (data)
        }
        fetch()
    }, [])


    return (
        <div>
            <h1 className = "text-2xl font-bold mb-4">My Orders</h1>
            <div className = "space-y-3">
                {orders.mao (o => (
                    <div key = {o._id} className = "bg-white p-4 rounded shadow">
                        <div> Order : { o._id} </div>
                        <div> Status : { o.status} </div>

                    </div>
                ))}
            </div>
        </div>
    )
}