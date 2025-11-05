import express from "express"
import http from "http"
import { Server as IOServer} from "socket.io"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import cors from "cors"
import helmet from "helmet"
import cookieParser from "cookie-parser"
import morgan from "morgan"
import mongoSanitize from "express-mongo-sanitize"
import xss from "xss-clean"

import authRoutes from"./routes/authRoutes.js"
import productRoutes from "./routes/productRoutes.js"
import orderRoutes from "./routes/orderRoutes.js"
import { errorHandler, notFound } from "./middlewares/errorMiddleware.js"
import { initSocket } from "./sockets/index.js"


dotenv.config();
const app = express ();
const server = http.createServer(app);
const io = new IOServer (server , {
    cors : {
        origin : process.env.CLIENT_URL ||'*' ,
        methods : ['GET', 'POST']
    }
    
})


//connect DB
connectDB();

//middlewares

app.use(helmet());
app.use(cors({ origin : process.env.CLIENT_URL || true , credentials : true}))
app.use(express.json())
app.use(cookieParser())
app.use(mongoSanitizier())
app.use(xss())
if (process.env.NODE_ENV !== 'production') app.use(morgan('dev'));


//routes
app.use('/api/routes', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);



app.get ('/', (req,res) => {
    res.json ({ status :'ok', env: process.env.NODE_ENV || 'dev'});

})


app.use(notFound);
app.use(errorHandler);


initSocket(io);

const PORT = process.env.PORT || 5000;
server.listen ( PORT , ()=> console.log(`Server running on port ${PORT}`));


