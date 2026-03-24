const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
	name: {
		type: String,
		required: true,
	},
	age: Number,
	image: {
		type: String,
		required: true,
		default: "https://cdn-icons-png.flaticon.com/512/149/149071.png",
	},
});

const User = mongoose.model("User", userSchema);

module.exports = User;
