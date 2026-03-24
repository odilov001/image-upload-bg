const User = require("../models/user.model");

exports.createUser = async (req, res) => {
	try {
		const image = req.file ? req.file.filename : "https://cdn-icons-png.flaticon.com/512/149/149071.png";
		const user = await User.create({
			name: req.body.name,
			age: req.body.age,
			image,
		});

		if (!req.file) {
			res.json({
				id: user._id,
				name: user.name,
				age: user.age,
				image: user.image,
			});
		}

		res.json({
			id: user._id,
			name: user.name,
			age: user.age,
			image: `http://localhost:4000/${user.image}`,
		});
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};

exports.getAllUsers = async (req, res) => {
	try {
		const users = await User.find();
		const result = users.map((user) => ({
			id: user._id,
			name: user.name,
			age: user.age,
			image: `http://localhost:4000/${user.image}`,
		}));
		res.status(200).json(result);
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};
