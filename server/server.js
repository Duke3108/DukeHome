require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { connectionDatabase } = require("./configs/dbConnect");
const initRoutes = require("./routes");

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"]
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectionDatabase();
initRoutes(app)

const port = process.env.PORT || 8888;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
