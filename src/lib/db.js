const { ServerApiVersion } = require('mongodb');

if (!process.env.DB_URL) {
  throw new Error('DB_URL is not defined');
}

const client = new MongoClient(process.env.DB_URL, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function getDB(dbname = 'test') {
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    return client.db(dbname);
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  }
}

export async function getCollection(collectionName) {
  const db = await getDB('next_blog_db');
  if (!db) return db.collection(collectionName);

  return null;
}
