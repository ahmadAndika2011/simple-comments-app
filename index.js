const express = require("express")
const app = express()
PORT = 3000
const path = require("path")
const methodOverride = require("method-override")
const {v4: uuid} = require("uuid")
const { json } = require("stream/consumers")
const fs = require("fs")
const dotenv = require("dotenv")
dotenv.config()

app.use(express.urlencoded({extended: true}))
app.use(express.json())
app.use(methodOverride("_method"))
app.set("views", path.join(__dirname, "views"))
app.set("view engine", "ejs")

// let comments = [
//     { id: uuid(), username: "Alice", comment: "Great content!" },
//     { id: uuid(), username: "Budi", comment: "Very helpful, thanks." },
//     { id: uuid(), username: "Citra", comment: "I enjoyed reading this." },
//     { id: uuid(), username: "Doni", comment: "Nice work, keep it up." },
//     { id: uuid(), username: "Elisa", comment: "This is exactly what I needed." }
// ]
let comments = JSON.parse(
    fs.readFileSync("./data/comments.json", "utf-8")
)

function saveComments(){
    fs.writeFileSync(
        "./data/comments.json",
        JSON.stringify(comments, null, 2)
    )
}

app.get("/comments", (req, res) => {
    res.render("comments/index", {comments})
})

app.get("/comments/new", (req, res) => {
    res.render("comments/new")
})

app.get("/comments/:id", (req, res) => {
    const {id} = req.params
    const comment = comments.find(c => c.id === id)
    res.render("comments/show", {comment})
})

app.get("/comments/:id/edit", (req, res) => {
    const {id} = req.params
    const comment = comments.find(c => c.id === id)
    res.render("comments/edit", {comment})
})

app.post("/comments", (req, res) => {
    const {username, comment} = req.body
    comments.push({id: uuid(), username, comment})
    saveComments()
    res.redirect("/comments")
})

app.patch("/comments/:id", (req, res) => {
    const { id } = req.params;    
    const {comment} = req.body
    const foundComment = comments.find(c => c.id === id)
    foundComment.comment = comment
    saveComments()
    res.redirect("/comments")
});

app.delete("/comments/:id", (req, res) => {
    const {id} = req.params
    comments = comments.filter(c => c.id !== id)
    saveComments()
    res.redirect("/comments")
})

//? API
app.get("/api/comments", (req, res) => {
    const {password} = req.query

    const realPassword = process.env.API_PASSWORD
    
    if(password !== realPassword){
        return res.status(401).json({
            message: "You Can't Access the api, when you don't know the passwrod"
        })
    }

    res.json(comments)
})

app.listen(PORT, () => {
    console.log(`Running at http://localhost:${PORT}`)
})