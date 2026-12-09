import express from "express";

const app = express();

app.use(express.json());

app.post("/sensor", (req, res) => {
    console.log(req.body);

    res.status(200).send("success")
})

const PORT = process.env.PORT || 3000

app.listen(PORT, ()=> {
    console.log(`Server running on port 3000: ${PORT}`)
})