const express = require("express")
const app = express()
PORT = 3000

// app.use((req, res) => {
//     res.send("<h1>Whassup</h1>")
// })

app.use(express.urlencoded({extended: true}))
app.use(express.json())


app.get("/", (req, res) => {
    res.send("Welcome to home")
})

app.post("/add/user", (req, res) => {
    const {username} = req.body
    res.send(`Add new User ${username}`)
})

app.get("/greet", (req, res) => {
    res.send("Hello buddy")
})

app.get("/user/:username", (req, res) => {
    const {username} = req.params
    res.send(`hello ${username}`)
})

app.get("/search", (req, res) => {
    const {q} = req.query
    res.send(`you search ${q}`)
})

app.get("/{*path}", (req, res) => {
    res.send("Not Found Path")
})

app.listen(PORT, () => {
    console.log(`Running at http://localhost:${PORT}`)
})