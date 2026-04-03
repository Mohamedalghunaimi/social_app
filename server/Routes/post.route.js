const { protectRoute } = require("../controllers/auth.controller");
const { createPost, getMyPosts, getFriendsPosts, likePost, cancelLike } = require("../controllers/post.controller");
const { upload } = require("../methods/multer");

const postRouter = require("express").Router();
postRouter.route("/create-post").post(protectRoute,upload.array("images",10),createPost)
postRouter.route("/profile-posts/:id").get(protectRoute,getMyPosts)
postRouter.route("/friends-posts").get(protectRoute,getFriendsPosts)
postRouter.route("/like-post").post(protectRoute,likePost)
postRouter.route("/cancel-like").post(protectRoute,cancelLike)


module.exports = {
    postRouter
}