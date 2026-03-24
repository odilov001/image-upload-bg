const express = require("express");
const cors = require("cors");
const router = require("./routes/user.routes");
const connectDB = require("./config/db");

const app = express();
connectDB();

const PORT = 4000;

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static("uploads"));
app.use("/api/users", router);

app.use((err, req, res, next) => {
	res.status(500).json({ message: err.message });
});

app.listen(PORT, () => {
	console.log(`Server running on PORT ${PORT}`);
});
