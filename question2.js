import express from "express";
import fs from "fs";
import path from "path";
const app = express();

app.use(express.json());
let path1=path.resolve("updatefile.json")
let users = JSON.parse(fs.readFileSync(path1, {encoding:"utf8"}));

app.patch("/home1/:id", (req, res) => {

    let id = Number(req.params.id);

    let user = users.find((u) => u.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User ID not found."
        });
    }

    let data = req.body;
    if (data.age) {
        user.age = data.age;
    }
    fs.writeFileSync(path1, JSON.stringify(users),{encoding:"utf8"});

    res.json({
        message: "User age updated successfully."
    });
});

app.listen(20000, () => {
    console.log("Server is running on port 3000");
});