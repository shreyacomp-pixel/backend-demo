const mongoose = require('mongoose');
const app = require('./app');

const port = process.env.PORT || 5000;
const uri = process.env.MONGO_URI || 'mongodb://root:example@localhost:27017/tasks?authSource=admin';

mongoose.connect(uri)
  .then(() => app.listen(port, () => console.log(`API listening on ${port}`)))
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
