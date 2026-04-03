const { protectRoute } = require("../controllers/auth.controller");
const {
  sendFollow,
  sendConnection,
  acceptRequest,
  getPendingConnections,
  unfollow,
  connectionInfo,
} = require("../controllers/userInfo.controller");

const userRouter = require("express").Router();
userRouter.route("/send-follow").post(protectRoute, sendFollow);
userRouter.route("/send-connection").post(protectRoute, sendConnection);
userRouter.route("/accept-connection").post(protectRoute, acceptRequest);
userRouter
  .route("/pending-connections")
  .get(protectRoute, getPendingConnections);
userRouter.route("/unfollow").post(protectRoute, unfollow);
userRouter
  .route("/connection-info/:userId")
  .get(protectRoute, connectionInfo);

module.exports = {
  userRouter,
};
