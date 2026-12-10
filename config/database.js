const { MongoClient } = require("mongodb");

require("dotenv").config();

const dbName = process.env.DB_NAME;

let client;

// Previously this was only assigned when NODE_ENV was exactly "development" or
// "production", so an unset NODE_ENV handed `undefined` to MongoClient and the
// process died at startup with a TypeError. Default to DB_STRING and fail with
// a message that says what to set.
function resolveDbString() {
  const production = process.env.NODE_ENV === "production";
  const connectionString = production
    ? process.env.DB_STRING_PROD || process.env.DB_STRING
    : process.env.DB_STRING;

  if (!connectionString) {
    throw new Error(
      production
        ? "DB_STRING_PROD is not set (or DB_STRING as a fallback)."
        : "DB_STRING is not set. Example: mongodb://127.0.0.1:27017"
    );
  }

  if (!process.env.DB_NAME) {
    throw new Error("DB_NAME is not set. Example: garshs-demo");
  }

  return connectionString;
}

async function connectToDB() {
  if (!client) {
    client = await MongoClient.connect(resolveDbString(), {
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
