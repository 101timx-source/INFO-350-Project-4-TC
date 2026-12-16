const express = require('express');
const path = require('path');
const app = express();

// Load environment variables from .env file
const PORT = process.env.PORT || 3000;
const greeting = process.env.GREETING || 'Merry Christmas!';

// Middleware to parse JSON and serve front-end files from /public
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Middleware to log incoming requests
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Sample data for demonstration purposes
let items = [
  {

// Sample user data

    id: 1,
    name: "Leanne Graham",
    email: "Sincere@april.biz",
    username: "Bret",
    phone: "1-770-736-8031",
    website: "hildegard.org",
    address: { street: "Kulas Light", suite: "Apt. 556", city: "Gwenborough", zipcode: "92998-3874" },
    company: { name: "Romaguera-Crona", catchPhrase: "Multi-layered client-server neural-net", bs: "harness real-time e-markets" }
  },
  {
    id: 2,
    name: "Ervin Howell",
    email: "Shanna@melissa.tv",
    username: "Antonette",
    phone: "010-692-6593",
    website: "anastasia.net",
    address: { street: "Victor Plains", suite: "Suite 879", city: "Wisokyburgh", zipcode: "90566-7771" },
    company: { name: "Deckow-Crist", catchPhrase: "Proactive didactic contingency", bs: "synergize scalable supply-chains" }
  }
];

// GET /api/items - Returns a list of users/items
app.get('/api/items', (req, res) => {
  res.json({
    greeting: greeting,
    items: items
  });
});

// POST /api/items - Adds a new user/item to the list
app.post('/api/items', (req, res) => {

// Validate the incoming request body
  const { name, email, color } = req.body;

// Check if all required fields are provided
  if (!name || !email || !color) {

// If any required field is missing, return a 400 Bad Request response with an error message
    return res.status(400).json({ error: 'Name, email, and favorite color are required.' });
  }

// Create a new item object with the provided data and a unique ID
  const newItem = {
    id: items.length + 1,
    name: name,
    email: email,
    color: color,
    isFormUser: true
  };

// Add the new item to the items array
  items.push(newItem);

// Return a 201 Created response with a success message and the newly added item
  res.status(201).json({ message: 'Item added!', item: newItem });
});


// Start the server and listen on the specified port
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
