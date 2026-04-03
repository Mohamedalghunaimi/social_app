const { protectRoute } = require("../controllers/auth.controller");
const { createStory, getStories, deleteSingleStory } = require("../controllers/story.controller");
const { upload } = require("../methods/multer");

const storyRouter = require("express").Router();
storyRouter.route("/create-story").post(protectRoute,upload.single("image"),createStory)
storyRouter.route("/get-stories").get(protectRoute,getStories)
storyRouter.route("/:id").delete(protectRoute,deleteSingleStory)

module.exports = {
    storyRouter
}