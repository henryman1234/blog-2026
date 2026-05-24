import express from "express";
import http from "http"
import cors from "cors"
import cookieParser from "cookie-parser";
import { connectDB } from "./utils/db.js";
import authRouter from "./routes/auth.js"
import usersRouter from "./routes/users.js"
import commentsRouter from "./routes/comments.js"
import postsRouter from "./routes/posts.js"
import webhooksRouter from "./routes/webhooks.js"
import {clerkMiddleware, requireAuth} from "@clerk/express"


const app = express()

const httpServer = http.createServer(app)

app.use(clerkMiddleware())


app.use("/api/webhooks", webhooksRouter)


// Middleware for uploading files
app.use(function(req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");
    res.header(
        "Access-Control-Allow-Headers",
        "Origin, X-Requested-With, Content-Type, Accept"
    );
    next()
})

//Middleware de parsing généraux pour toutes les routes
app.use(cors({
    origin: process.env.CLIENT_ORIGIN,
    credentials: true,
    allowedHeaders: ["Authorization", "Content-Type"]
}))
app.use(express.json())
app.use(cookieParser())


// Routes
app.use("/api/auth", authRouter )
app.use("/api/users", usersRouter)
app.use("/api/comments", commentsRouter)
app.use("/api/posts", postsRouter)

/******************************************** */
// TESTING CLERK AUTH MIDDLEWARE
/******************************************** */

app.get("/api/auth-state", function (req, res) {
    const authState = req.auth()
    console.log("req.auth",authState)
    res.json(authState)
})

app.get("/protected", function (req, res) {
    const {userId} =req.auth()
    if (!userId) {
        res.status(401).json({message: "You are not connected"})
    }
    res.status(200).json({message: "You are connected"})
})

app.get("/auth", requireAuth(), function (req, res) {
    res.json({message: "vous etes connecté!"})
})

app.get("/", function(req, res) {
    res.send("Page d'acceuil du serveur local ou ngrok")
})

// HandleError
app.use(function (err, req, res, next) {

    return res.json({
        message: err.message || "Une érreur est survenue",
        status: err.status || 500,
        stack: err?.stack
    })
})


const port = process.env.PORT || 5000

try {
    await connectDB()
    // Launch the server
    httpServer.listen(port, function(){
        console.log(`Server is running on port ${port}`)
    })
} catch (error) {
    console.error("The server failed to start", error)
    process.exit(1)
}