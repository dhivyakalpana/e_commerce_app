import mongoose from "mongoose"

const orderItemSchema = new mongoose.Schema ({
    product : { type : mongoose.Schema.Types.ObjectId, ref: "Product", required: true},
    name : String,
    qty : Number,
    price : Number,
    image : String
})

const orderSchema = new mongoose.Schema ({
    user : { type :mongoose.Schema.Types.ObjectId , ref : 'User' , required : true},
    orderItems : [orderItemSchema],
    shippingAddress : {},
    paymentMethod : String ,
    paymentResult : {},
    taxPrice : Number,
    shippingPrice : Number ,
    totalPrice : Number,
    isPaid : { type : Boolean , default : false},
    paidAt : Date,
    status : { type : String , default : 'pending'} //pending , confirmed , packed, shipped , out-for-delivery , delivered
}, { timestamps : true});

const Order = mongoose.model ('Order', orderSchema);
export default Order;
