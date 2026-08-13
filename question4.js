
import express from "express";

const app = express();

app.use(express.json());

app.get("/about2", (req, res) => {
    let name = String(req.query.name);

    if (req.body.name !== name) {
        return res.status(404).json({
            message: "user not found"
        });
    }

    res.json(req.body);
});

app.listen(2005, () => {
    console.log("server running on port 2005");
});