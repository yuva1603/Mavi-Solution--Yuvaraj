const bcrypt = require('bcryptjs');
const adminHash = bcrypt.hashSync('Admin@123', 10);
const clientHash = bcrypt.hashSync('Client@123', 10);
console.log('Admin@123 hash:', adminHash);
console.log('Client@123 hash:', clientHash);
