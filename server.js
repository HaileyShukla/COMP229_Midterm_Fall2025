// COMP229 Midterm
const express = require('express');
const app = express();
app.use(express.json());

//given array
let sports = ['Soccer', 'Handball', 'Volleyball', 'Cricket', 'Swimming'];

//helpers
const isValidId = (id) => Number.isInteger(id) && id >= 0 && id < sports.length;
const formatItem = (id) => ({ id, sportName: sports[id] });

//GET all items
app.get('/api/HSitems', (req, res) => {
  const items = [];
  for (let i = 0; i < sports.length; i++) {
    if (sports[i] !== null && sports[i] !== undefined) {
      items.push(formatItem(i));
    }
  }
  res.json(items);
});

//GET item by id
app.get('/api/HSitems/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (!isValidId(id) || sports[id] == null) {
    return res.status(404).json({ error: 'Item not found' });
  }
  return res.json(formatItem(id));
});

//POST add new item 
app.post('/api/HSitems', (req, res) => {
  const { sportName } = req.body || {};
  if (typeof sportName !== 'string' || sportName.trim().length === 0) {
    return res
      .status(400)
      .json({ error: 'sportName (non-empty string) is required' });
  }
  const trimmed = sportName.trim();
  sports.push(trimmed);
  const id = sports.length - 1; // ✅ fixed
  return res.status(201).json(formatItem(id));
});

//PUT update item by id
app.put('/api/HSitems/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (!isValidId(id) || sports[id] == null) {
    return res.status(404).json({ error: 'Item not found' });
  }

  const { sportName } = req.body || {};
  if (typeof sportName !== 'string' || sportName.trim().length === 0) {
    return res
      .status(400)
      .json({ error: 'sportName (non-empty string) is required' });
  }

  sports[id] = sportName.trim();
  return res.json(formatItem(id));
});

//DELETE remove item by id 
app.delete('/api/HSitems/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (!isValidId(id) || sports[id] == null) {
    return res.status(404).json({ error: 'Item not found' });
  }
  const removed = sports[id];
  sports[id] = null;
  return res.json({ message: 'Deleted', id, sportName: removed });
});

//root
app.get('/', (req, res) => {
  res.send('HS API is running. Try GET /api/HSitems');
});

//listen on port 8080
const port = 8080;
app.listen(port, () => {
  console.log(`HS API listening on port ${port}`);
});
