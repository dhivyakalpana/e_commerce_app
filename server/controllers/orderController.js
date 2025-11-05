import asyncHandler from "express-async-handler"
import Order from "../models/orderModel.js"
import Product from "../models/productModel.js"
import { addEmailJob } from "../jobs/emailJob.js"


export const addOrder = asyncHandler (async (req , res)=> {
    const { orderItems, shippingAddress, paymentMethod, itemsPrice, shippingPrice, taxPrice, totalPrice } = req.body;
    if(!orderItems || orderItems.length === 0){
        res.status (400);
        throw new Error ('No order Items');
    }

    const order = new Order ({
        user : req.user._id,
        orderItems,
        shippingAddress,
        paymentMethod,
        taxPrice,
        shippingPrice,
        totalPrice
    });

    const createdOrder = await order.save();


    // decrement stock (simple approach)
    for (const item of orderItems) {
        await Product.findByIdAndUpdate(item.product, { $inc : {countInStock : -item.qty}});

    }

    //enqueue email job
    addEmailJob({ to : req.user.email, subject : 'Order confirmed', text: `Order ${createdOrder._id} confirmed`});

    res.status(201).json (createdOrder);
});

export const getOrderById = asyncHandler (async (req,res) => {
    const order = await Order.findById (req.params.id).populate('user', 'name email');
    if(order){
        res.json (order);
    }
    else {
        res.status(404);
        throw new Error ('Order not found');
    }
})


export const updateOrderStatus = asyncHandler (async (req,res) => {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);
    if(!order){
        res.status(404);
        throw new Error ('Order not found');
    }
    order.status = status;
    if( status === 'delivered'){
        order.isPaid = true,
        order.paidAt = Date.now();
        const updated = await order.save();
        if(req.app && req.app.get('io')){
            req.app.get('io').emit('orderUpdated', updated);
        }
        res.json (updated);
    }
})



