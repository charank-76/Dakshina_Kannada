// server.js
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Sample data
const destinations = [
  { id: 11, name: "Panambur Beach", category: "Beach", description: "A beautiful beach in Mangalore.", image: "https://th.bing.com/th?id=OLC.lT0bHOGOENc7+w480x360&w=211&h=140&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=Local&rm=2" },
  { id: 12, name: "Kudroli Gokarnath Temple", category: "Temple", description: "'Famous temple dedicated to Lord Gokarnanatheshwara, built by the Billava community.", image:"https://th.bing.com/th/id/OIP.QOetxbYt58yMEd6udy2JMwHaEi?w=285&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"},
  { id: 17, name: "Kudremukh Trek", category: "Trekking", description: "A scenic trek in the Western Ghats.", image: "https://tse1.mm.bing.net/th/id/OIP.prIABRMAyPe2rWqDcHw4_wHaD-?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" }
];

const hotels = [
  { id: 10, name: "RiverRoost Resorts", location: "Mulki", price: 4000, rating: 4.7,image_url:"https://th.bing.com/th/id/OIP.hD9-E2X4BKvpRgnmCQmqAwHaEL?w=285&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"},
  { id: 19, name: "Hotel Deepa Comforts", location: "Mangalore", price: 3200, rating: 4.5,image_url:"https://th.bing.com/th/id/OIP.3TKGqXIt3SNVyA8Hd3aS1wHaFS?w=220&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" }
];

const events = [
  { id: 20, name: "Kambla", date: "2025-12-05", location: "Mangalore", description: "Traditional buffalo race held in water-filled paddy fields." },
  { id: 29, name: "Yakshagana performance", date: "2025-09-20", location: "Mangalore", description: "A traditional theatre form combining dance, music, and dialogues." },
{ id: 31, name: "Mangalore Dasara", date: "2025-08-20", location: "Mangalore", description: "A grand celebration at Kudroli Temple with illuminated decorations." }
];

// API endpoints
app.get("/destinations", (req, res) => res.json(destinations));
app.get("/hotels", (req, res) => res.json(hotels));
app.get("/events", (req, res) => res.json(events));

app.post("/booking", (req, res) => {
  console.log("Booking received:", req.body);
  res.json({ success: true, message: "Booking confirmed!" });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));