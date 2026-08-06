const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(express.static(path.join(__dirname, "public")));


app.post("/submit", (req, res) => {
    const { name, message } = req.body;

    const data =
`Name: ${name}
Message: ${message}
Time: ${new Date().toLocaleString()}
------------------------------------
`;

    fs.appendFile("data.txt", data, (err) => {
        if (err) {
            console.log(err);
            return res.status(500).send("Error saving data.");
        }

        res.send("Data saved successfully!");
    });
});


app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
});