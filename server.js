const express = require("express");
const cors = require("cors");
const processGraph = require("./utils/processGraph");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const PORT = process.env.PORT || 3000;

app.get("/", (req,res)=>{
    res.send("API Running");
});

app.post("/bfhl", (req, res) => {

    const data = req.body.data;

    if (!Array.isArray(data)) {
        return res.status(400).json({
            error: "data must be an array"
        });
    }

    const user = {
        user_id: "shridhisuman_28032006",
        email: "shridhi1485.be23@chitkarauniversity.edu.in",
        roll: "2311981485"
    };

    const result = processGraph(data, user);

    res.json(result);

});

app.listen(PORT,()=>{
    console.log(`Server Started on ${PORT}`);
});

// http://localhost:3000/bfhl