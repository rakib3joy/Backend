require('dotenv').config()
const express = require('express');
const app = express();
const port = 4000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});


app.get('/twitter', (req, res) => {
   res.send("HEllo, HI");

});

app.get("/login", (req, res) => {
    res.send("<h1> Please LOGIN at CHaiaur PAGE </h1>");

})


app.get("/youtube", (req, res) => {
    res.send("<h2> Hello Youtube </h2>")
})

app.get("/kutta", (req, res) => {
    res.send("Hello Kutta");
});


app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});