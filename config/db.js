const mongoose = require("mongoose");
const connectDB = async () => {
	try {
		await mongoose.connect("mongodb://127.0.0.1:27017/image-upload");
		console.log("Mongo DB ulandi");
	} catch (error) {
		console.log(error);
		process.exit(1);
	}
};

module.exports = connectDB;
