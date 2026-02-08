const Abi = require('../Web3/Abi.json');
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const ethers=require('ethers');
const app = express();
const PORT = 5000;


const CA='0xd3261d124D7825231855510453a427cF299703f1';
const provider=ethers.JsonRpcProvider('https://sepolia.drpc.org');
const contract = ethers.Contract(CA,Abi,provider);
// Middleware
app.use(cors());
app.use(bodyParser.json());

// Dummy user data (username & password)
const dummyUser = {
  email: 'test@example.com',
  password: '123456'
};

// POST /login endpoint
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  if (email === dummyUser.email && password === dummyUser.password) {
    return res.status(200).json({ success:true , message: 'Login successful', user: { email } });
  } else {
    return res.status(401).json({ success:false , message: 'Invalid email or password' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
