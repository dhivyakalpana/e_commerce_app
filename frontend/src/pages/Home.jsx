import React , { useEffect , useState } from "react"
import api from "../api/axios"
import { Link } from "react-router-dom"

export default function Home () {
    const [ products, setProducts] = useState([])


    useEffect (() => {
        const fetch = async () => {
            const { data } = await api.get ('/products')
            setProducts (data.products || data)
        }
        fetch()
    }, [])  //useEffect runs only once becoz of dependency array
    // data.products || data is a small safety check:
    //if backend sends { products : [...]} use that
    //if backend directly sends [...] use that instead


   return (
    <div>
        <h1 className = "text-2xl font-bold mb-4">
            Products
        </h1>
        {/* Products - Page Heading - top level wrapper div for entire component  */}

        <div className = "grid grid-cols-1 md:grid-cols-3 gap-4">
            {products.map (p => (
                <div key = {p._id} className = "bg-white p-4 rounded shadow"> 
                    <h3 className = "font-semibold"> {p.name} </h3>
                    <p className = "text-sm">₹{p.price}</p>
                    <Link to = {`/product/${p._id}`} className = "text-blue-600">View</Link>
                    {/* to = {/product /${p._id}} -> builds a URL like /products/12345
                      className = "text-blue-600 is blue colored link text" */}

                </div>
            ))}
        </div>
    </div>
   )
}


//use State is to store the fetched data - useState is used to store products in component state
// useEffect is to fetch data on mount - Run side Effects (like fetching data when page loads)
//map () map function is to loop through and render products
//Link is to navigate without page reload
