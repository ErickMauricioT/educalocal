const express = require("express")
const cors = require("cors")
const path = require("path")
const fs = require("fs")

const app = express()
app.use(cors())
app.use(express.json())

const frontendPath = path.join(__dirname, "../frontend")

app.use(express.static(frontendPath))

app.get("/materials", (req, res) => {
  const filePath = path.join(frontendPath, "materials.json")
  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) return res.status(500).send("Erro ao ler dados")
    res.json(JSON.parse(data))
  })
})

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000")
})