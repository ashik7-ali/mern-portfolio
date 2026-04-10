import { motion } from "framer-motion";
import { useState, useEffect } from "react"

function Contact(){
    const [name, setName] = useState("")
    const [message, setMeassage] = useState("")
    const [contacts, setContacts] = useState([])
    const [status, setStatus] = useState("")
    const [loading, setLoding] = useState(false)


        const fetchContacts = () => {
                fetch("http://localhost:5000/contacts")
                .then(res =>res.json())
                .then(data => setContacts(data))
              }

              useEffect(() =>{
                fetchContacts()
              }, [])

              const deleteContact = async (id) => {
                await fetch(`http://localhost:5000/contact/${id}`, {
                  method: "DELETE"
                })
                fetchContacts() //refresh UI
              }

    return(
        <div id="contact" style={{ 
          padding: "50px", 
          textAlign: "center",
          backgroundColor: "#fff"
          }}>
            <h2>Contact Me</h2>

            <div style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "10px"
            }}>

            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ padding: "10px", width: "250" }}
              />

              <br /><br />

              <textarea
              placeholder="Your Message"
              value={message}
              onChange={(e) => setMeassage(e.target.value)}
              style={{ padding: "10px", width: "250" }}>

              </textarea>

              <br /><br />

              <button disabled={loading}>
                {loading ? "sending..." : "send"}
              </button>

              </div>

             <p>{status}</p>

<h3>Saved Messages:</h3>

{contacts.map((c) => (
  <div key={c._id}>
    <p><strong>{c.name}</strong>: {c.message}</p>
  </div>
))}

              <button onClick={async() => {
                 if (name === "" || message === "") {
                   alert("Please fill all fields")
                   return
                 }

                const response = await fetch("http://localhost:5000/contact", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ name, message })
                })

                const data = await response.text()

                console.log(data)

            
                
              }}>
                Send
              </button>

              <h3>Saved Messages</h3>

              {contacts.map((c) => (
                <div key={c._id}>
                  <p><strong>{c.name}:</strong>{c.message}</p>

                  <button onClick={() => deleteContact(c._id)}>
                    Delete
                  </button>
                  </div>
              ))}

          
        </div>
    )
}

export default Contact