const { protectRoute } = require("../controllers/auth.controller");
const { createGroup, getGroups } = require("../controllers/Group.controller");

const groupRouter = require("express").Router();
groupRouter.route("/create-group").post(protectRoute,createGroup);
groupRouter.route("/get-groups").get(protectRoute,getGroups);

module.exports = {
    groupRouter
}