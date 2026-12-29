// Store the shared workspace as a versioned document. Each operation reads the
// latest version and retries if another request changed it first.
export function createMongoWorkspace(collection, { initialData = null, aiEnabled = false } = {}) {
  return {
    async run(operation) {
      for (let attempt = 0; attempt < 6; attempt++) {
        const document = await collection.findOne({ _id: 'workspace' });
        let changed = false, nextData;
        const workspace = globalThis.PondWorkspace.createWorkspace(
          document ? document.data : structuredClone(initialData),
          data => { changed = true; nextData = structuredClone(data); },
          { aiEnabled }
        );
        const result = await operation(workspace);
        if (!changed) return result;
        const replacement = { _id: 'workspace', revision: (document?.revision || 0) + 1, data: nextData };
        if (!document) {
          try { await collection.insertOne(replacement); return result; }
          catch (error) { if (error.code === 11000) continue; throw error; }
        }
        const update = await collection.replaceOne({ _id: 'workspace', revision: document.revision }, replacement);
        if (update.matchedCount === 1) return result;
      }
      const error = new Error('The workspace changed at the same time. Please try again.');
      error.status = 409;
      throw error;
    }
  };
}

export async function connectMongoWorkspace(uri, options = {}) {
  const { MongoClient } = await import('mongodb');
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 15000 });
  try {
    await client.connect();
    const store = createMongoWorkspace(client.db('pondpilot').collection('workspaces'), options);
    // Initialize or migrate the workspace before accepting requests.
    await store.run(workspace => workspace.request('/api/bootstrap'));
    return { ...store, close: () => client.close() };
  } catch {
    await client.close().catch(() => {});
    throw new Error('Could not connect to MongoDB. Check the MONGODB_URI configuration and Atlas connection setup.');
  }
}
