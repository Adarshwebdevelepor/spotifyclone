const express = require('express')
const path=require("path")
const app = express()
const port = process.env.PORT||3000
const fs=require("fs");

app.use(express.static(__dirname));
const x = fs.readFileSync(path.join(__dirname, "index.html"), "utf-8");
app.get('/', (req, res) => {
  res.send(x);
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})