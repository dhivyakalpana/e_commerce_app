import React , { useState } from "react"
import api from "../api/axios"
import toast  from "react-hot-toast"

export default function Checkout () {
    const [ loading , setLoading ] = useState (false)

    const placeOrder = async () => {
        setLoading (true)
        try {
            const order = {
                orderItems : [{product : '0000000000000000000000000', name : 'Sample', qty: 1,price : 100}],
                shippingAddress : { address : 'Test', city :'City'},
                paymentMethod : 'stripe',
                itemsPrice : 100,
                shippigPrice : 0,
                taxPrice : 0,
                totalPrice : 100

            }

            const { data } = await api.post ('/orders', order)
            toast.success('Order placed')
            console.log (data)
        }
        catch(err){
            toast.error (err.response ?.data?.message  || 'Checkout failed')

        }
        finally {
            setLoading (false)
        }
    }


    }

    return (
      <div className = "max-w-md mx-auto bg-white p-6 rounded shadow text-center">
        <h2 className = "text-xl font-bold mb-4">Checkout</h2>
        <button onClick = {placeOrder} disabled = {loading} className = "bg-blue-600 text-white px-4 py-2 rounded">Place Order</button>

        </div>
     )