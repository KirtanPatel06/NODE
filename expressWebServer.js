const express = require('express');

const app = express();

app.use(express.json());

app.get("/menu", (req, res) => {
    res.json({
        items: ['thali', 'chammach']
    });
})


app.post("/order", (req, res) => {
    res.status(200).json({
        status: "order received",
        order: req.body
    })
})

app.listen(3000, ()=>{
    console.log("Express Server running on port 3000");
});