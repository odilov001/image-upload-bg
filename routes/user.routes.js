const multer = require("multer");
const express = require("express");
const router = express.Router();
const { createUser, getAllUsers } = require("../controllers/user.controller");

const storage = multer.diskStorage({
	destination: function (req, file, cb) {
		cb(null, "./uploads");
	},
	filename: function (req, file, cb) {
		cb(null, Date.now() + "-" + file.originalname);
	},
});

const upload = multer({ storage });

router.post("/", upload.single("image"), createUser);
router.get("/", getAllUsers);

module.exports = router;
