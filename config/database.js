const { MongoClient } = require("mongodb");

require("dotenv").config();

const dbName = process.env.DB_NAME;

let client;
let dbString;

if (process.env.NODE_ENV === 'development') {
   dbString = process.env.DB_STRING
} else if (process.env.NODE_ENV === 'production') {
   dbString = process.env.DB_STRING_PROD
}

async function connectToDB() {
  if (!client) {
    client = await MongoClient.connect(dbString, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Connected successfully to database");
  }

  // const adminDb = client.db('admin');
  // const result = await adminDb.command({ currentOp: 1, $all: true });
  // const clientCount = result.inprog.filter(op => op.client).length;
  // console.log(`Number of running clients: ${clientCount}`);

  return client.db(dbName);
}

module.exports = { connectToDB };

// main()
// .then(console.log)
// .catch(console.error);
// .finally(() => client.close());
