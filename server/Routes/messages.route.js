const { protectRoute } = require("../controllers/auth.controller");
const { sendMessage, getMessages, getRecentMessages } = require("../controllers/Messages.controller");
const { upload } = require("../methods/multer");

const messageRouter = require("express").Router();
messageRouter.route("/send-message/:receiver").post(protectRoute,upload.array("images",10),sendMessage)
messageRouter.route("/get-messages/:receiver").get(protectRoute,getMessages)
messageRouter.route("/recent-messsages").get(protectRoute,getRecentMessages)

module.exports = {
    messageRouter
}