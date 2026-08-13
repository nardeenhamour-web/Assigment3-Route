import express from "express";

const app = express();

app.use(express.json());

app.get("/users2/:id", (req, res) => {
    const id = Number(req.params.id);

    if (req.body.id !== id) {
        return res.status(404).json({
            message: "user not found"
        });
    }

    res.json(req.body);
});

app.use((req, res) => {
    res.status(404).json({
        message: "route not found"
    });
});

app.listen(7009, () => {
    console.log("server running on port 7007");
});