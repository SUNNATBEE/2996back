const express = require("express");
const cors = require("cors");
const UserRouter = require("./src/routers/user.routes");
require("dotenv").config();
const app = express();
const connectDb = require("./src/config/db")

app.use(cors());

app.use(express.json());
connectDb()
app.use("/" ,UserRouter);

const PORT = 8080;


app.listen(PORT, () => {
    console.log(` server ishga tushdi http://localhost:${PORT} `);
    
})
