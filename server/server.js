const bodyParser = require("body-parser")
var session = require('express-session');
var MongoDBStore = require('connect-mongodb-session')(session);
const passport = require("passport")
const express = require("express")
const { main } = require("./models/user.model")
const { authRouter } = require("./Routes/auth.route");
const { localPassport } = require("./passports/local");
const { googlePassport } = require("./passports/google");
const { postRouter } = require("./Routes/post.route");
const { storyRouter } = require("./Routes/story.route");
const { deleteStories } = require("./controllers/story.controller");
const { userRouter } = require("./Routes/User.route");
const { messageRouter } = require("./Routes/messages.route");
const app = express()
const { createServer } = require('node:http');
const server = createServer(app);
const { Server } = require('socket.io');
const { groupRouter } = require("./Routes/group.route");
const { Post } = require("./models/post.model");
const io = new Server(server,
{
  cors: {
    origin: "http://localhost:3000", // رابط تطبيق React
    methods: ["GET", "POST"]
  }
}
);
io.on("connection",(socket)=> {
  socket.on("joinToRoom",({id})=> {
    socket.join(id)

  })
  socket.on("sendMessage",({newMessage,friendId})=> {
    io.to(friendId).emit("receiveMessage",{newMessage})
  })
  socket.on("like-post",async ({postId,postUserId})=> {
    try {
        const post = await Post.findById(postId)
        if(!post) {
            return res.json({
                success:false,  
                message:"post is not exist"
            })
        }
        if(post.likes.includes(postUserId)) {
            return res.json({
                success:false,
                message:"forbidden !"
            })
        }
        const newPost = await Post.findByIdAndUpdate(postId,{
            $push :{
                likes:postUserId
            }
        },{new:true}).populate({
            path:"user",
            select:"username fullname profilePicture"
        })
        socket.emit("updatedPost",{postId,newPost})

    } catch (error) {
        console.error(error)
    }

  })
  socket.on("cancel-like",async ({postId,postUserId})=> {
    try {
        const post = await Post.findById(postId)
        if(!post) {
            return res.json({
                success:false,  

                message:"post is not exist"
            })
        }
        if(!post.likes.includes(postUserId)) {
            return res.json({
                success:false,
                message:"forbidden !"
            })
        }
        const newPost = await Post.findByIdAndUpdate (postId,{
            $pull :{
                likes:postUserId
            }
        },{new:true}).populate({
            path:"user",
            select:"username fullname profilePicture"
        })
        socket.emit("updatedPost",{postId,newPost})
        } catch (error) {
            console.log(error)
        }
  })



})
require("dotenv").config()


var store = new MongoDBStore({
  uri: process.env.db_url,
  collection: 'mySessions'
});
app.use(require('express-session')({
  secret: 'This is a secret',
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 * 7 // 1 week
  },
  store: store,
  resave: true,
  saveUninitialized: false
}));

localPassport(passport)
googlePassport(passport)
app.use(passport.initialize());
app.use(passport.session());


app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended:true}))
app.use(require("cors")({
    origin:["http://localhost:3000"],
    credentials:true
}))

main()
app.use("/api/auth",authRouter)
app.use("/api/post",postRouter)
app.use("/api/story",deleteStories,storyRouter)
app.use("/api/user",userRouter)
app.use("/api/message",messageRouter)
app.use("/api/group",groupRouter)
server.listen(process.env.PORT||5000,()=> {
    console.log(`welcome from port ${process.env.PORT}`)
})