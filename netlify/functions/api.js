const serverless = require('serverless-http');
const mongoose = require('mongoose');
const app = require('../../src/app'); // Import your Express app

// Connect to MongoDB (we ensure this happens once when the lambda container spins up)
let conn = null;
const connectToDB = async () => {
  if (conn == null) {
    conn = await mongoose.connect(process.env.DATABASE_URL, {
      serverSelectionTimeoutMS: 5000
    });
  }
  return conn;
};

// Wrap the Express app in a serverless handler
const handler = serverless(app);

module.exports.handler = async (event, context) => {
  // Make sure to add this so you can re-use `conn` between function calls.
  // See https://www.mongodb.com/blog/post/serverless-development-with-nodejs-aws-lambda-mongodb-atlas
  context.callbackWaitsForEmptyEventLoop = false;
  
  await connectToDB();
  
  return await handler(event, context);
};
