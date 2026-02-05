const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');

const { createToken } = require('./utils/auth');

const server = express();
dotenv.config();

server.use(cors())
server.use(express.json());
server.use(express.urlencoded({ extended: true }));

server.get('/', (_request, _response) => {
  _response.sendFile(path.join(__dirname, 'public/static', 'index.html'));
});

server.get('/information', (_request, _response) => {
  _response.sendFile(path.join(__dirname, 'public/static', 'information.html'));
});

server.post('/authenticate', async (_request, _response) => {
  const { username, password } = _request.body;
  if (!username || !password) _response
    .status(400).json({ success: false, message: 'Username and password are required' });
  if (username === 'admin' && password === 'admin1234') {
    /*
    * In a real application, you would verify the username and password against a database
    * and include more relevant information in the token payload, such as user ID, roles, and permissions.
    * For this demo, we are hardcoding the token payload with some sample data.
    */
    const token = await createToken({
      username,
      role: 'admin',
      permissions: ['read', 'write', 'delete'],
      signedAt: new Date().toISOString()
    });
    _response.status(200)
      .json({ success: true, message: 'Logged in successfully', token });
  } else {
    _response.status(401)
      .json({ success: false, message: 'Invalid Credentials' });
  }
});

server.listen(process.env.PORT, () => console.log(`Server is running on port ${process.env.PORT}`));