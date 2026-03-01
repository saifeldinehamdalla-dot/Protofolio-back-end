// MongoDB Indexing Script
// Run this in MongoDB shell or through a client

// Create indexes for Projects collection
db.projects.createIndex({ title: 1 });
db.projects.createIndex({ createdAt: -1 });

// Create indexes for Skills collection
db.skills.createIndex({ name: 1 });
db.skills.createIndex({ createdAt: -1 });

// Create indexes for About collection
db.about.createIndex({ title: 1 });
db.about.createIndex({ updatedAt: -1 });

// Create indexes for Contacts collection
db.contacts.createIndex({ email: 1 });
db.contacts.createIndex({ createdAt: -1 });

console.log('All indexes created successfully!');
