// For CommonJS (require)
// const dns = require('node:dns');
// dns.setServers(['1.1.1.1', '1.0.0.1']); // Cloudflare DNS

// // For ES Modules (import)
import dns from 'node:dns';
dns.setServers(['1.1.1.1', '1.0.0.1']);

import dotenv from 'dotenv'
dotenv.config()

import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import authRouter from './routes/auth.js'
import userRouter from './routes/user.js'
import interviewRouter from './routes/interview.js'
import http from 'http';
import { Server} from 'socket.io'
import interviewSocket from './sockets/interviewSocket.js'
// import { Socket } from 'dgram'
import  jwt from 'jsonwebtoken'
// import cookieParser from 'cookie-parser'

const port = process.env.PORT


const app = express()

app.use(express.json())

app.use(cors())


mongoose.connect(process.env.DB_URI).then(()=>{
    console.log(`DB connected`)
}).catch((err)=>{
    console.log(err.message)
 })
// mongoose.connect(process.env.DB_URI)
// .then(() => {
//     console.log("DB connected")

//     server.listen(port, () => {
//         console.log(`Server running on port ${port}`)
//     })
// })
// .catch((err) => {
//     console.log("DB connection error:", err.message)
// })

app.use("/auth",authRouter)

app.use("/user",userRouter)

app.use("/interview",interviewRouter)

//create a new server
const server = http.createServer(app)

//Create instance or socket io by providing serverinfo
const io = new Server(server,{
    cors : "*",
    methods : ["GET","POST"]
})

//Create a io middleware to get token

io.use((socket,next)=>{
    const token = socket.handshake.auth.token;
    // console.log(token,'token from frontend')

     console.log("Received Token:", token);
    console.log("Decoded Token:", jwt.decode(token));
    
    if(!token){
        socket.emit("auth", { message : "Token not provided"});
        // return next(new Error("Token not provided"));
        // socket.off();
    }

    try{
        const userData = jwt.verify(token,process.env.TOKEN_SECRET_KEY);

        socket.userId = userData.id;

        next();
    }catch(err){
        console.log(err.message, 'error while extracting token')
        // return next(new Error("Invalid or expired token"));
        // socket.off();
    }
})



//Once connection io established execute callback
io.on("connection",(socket)=>{
    console.log(socket.id,"socket id")

    console.log("socket connection established")
    console.log(socket.userId,"user id in sockets")

    interviewSocket(socket)
})


server.listen(port,()=>{
    console.log(`Server running on port ${port}`)
})


/* 

Step 1 : Create a folder for middlewares, then file for authMiddleware (verify jwt token and also check if token in expired)

// For CommonJS (require)
const dns = require('node:dns');
dns.setServers(['1.1.1.1', '1.0.0.1']); // Cloudflare DNS

// For ES Modules (import)
import dns from 'node:dns';
dns.setServers(['1.1.1.1', '1.0.0.1']);
*/