const express = require('express');
const app = express();

app.get("/", async (req, res) => {
    res.status(200).send('Xin chào bạn nhé!');

})

app.listen(3000, () => {
    console.log("Server is running on port 3000");

});

