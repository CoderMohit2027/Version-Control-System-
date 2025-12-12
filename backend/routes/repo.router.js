// const express = require("express");
// const repoController = require("../controllers/repoController");

// const repoRouter = express.Router();

// repoRouter.post("/repo/create", repoController.createRepository);
// repoRouter.get("/repo/all", repoController.getAllRepositories);
// repoRouter.get("/repo/:id", repoController.fetchRepositoryById);
// repoRouter.get("/repo/name/:name", repoController.fetchRepositoryByName);
// repoRouter.get("/repo/user/:userID", repoController.fetchRepositoriesForCurrentUser);
// repoRouter.put("/repo/update/:id", repoController.updateRepositoryById);
// repoRouter.delete("/repo/delete/:id", repoController.deleteRepositoryById);
// repoRouter.patch("/repo/toggle/:id", repoController.toggleVisibilityById);

// module.exports = repoRouter;

const express = require("express");
const repoController = require("../controllers/repoController");

const repoRouter = express.Router();

// CREATE
repoRouter.post("/repo/create", repoController.createRepository);

// GET ALL
repoRouter.get("/repo/all", repoController.getAllRepositories);

// SPECIFIC ROUTES (must be BEFORE :id)
repoRouter.get("/repo/user/:userID", repoController.fetchRepositoriesForCurrentUser);
repoRouter.get("/repo/name/:name", repoController.fetchRepositoryByName);

// DYNAMIC ROUTE — MUST BE LAST
repoRouter.get("/repo/:id", repoController.fetchRepositoryById);

// UPDATE
repoRouter.put("/repo/update/:id", repoController.updateRepositoryById);

// DELETE
repoRouter.delete("/repo/delete/:id", repoController.deleteRepositoryById);

// TOGGLE
repoRouter.patch("/repo/toggle/:id", repoController.toggleVisibilityById);

module.exports = repoRouter;

