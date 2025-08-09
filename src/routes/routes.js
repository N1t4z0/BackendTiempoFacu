const { Router } = require("express");
const healthRoutes = require("./healthRoute");
const usersRoutes = require("./usersRoute");



const router = Router();

router.use("/health", healthRoutes);
router.use("/users", usersRoutes);


module.exports = router;
