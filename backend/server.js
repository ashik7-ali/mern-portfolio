const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")

const app = express()

app.use(cors())
app.use(express.json()) //allows us to read JSON data

mongoose.connect("mongodb://127.0.0.1:27017/portfolio")
.then(() => console.log("mongoDB connected"))
.catch((err) => console.log(err))

const Contact = mongoose.model("contact",{
    name: String,
    email: String,
    message: String
})

app.get("/", (req, res) =>{
    res.send("server is running")
})

app.post("/contact", async (req, res) => {
    try{
    const { name, message } = req.body

    const newContact = new Contact({
        name,
        message
    })

    await newContact.save()

    console.log("saved to DB:", name, message)

    res.send("Message saved!")
} catch (err) {
    console.error(err)
    res.status(500).send("Error saving data")

}
})

app.get("/contacts", async(req, res) =>{
    try{
        const contacts = await Contact.find()
        res.json(contacts)
    } catch(err) {
        console.error(err)
        res.status(500).send("Error fetching data")
    
    }
})

app.delete("/contact/:id", async (req, res) =>{
    try{
        const { id } = req.params

        await Contact.findByIdAndDelete(id)

        res.send("delete successfully")
    } catch (err) {
        console.error(err)
        res.status(500).send("error deleting data")
    }
})

app.listen(5000, () => {
    console.log("server started on port 5000")
})