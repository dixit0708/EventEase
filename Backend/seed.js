const dotenv = require('dotenv'); dotenv.config();
const connectDB = require('./config/db');
const User = require('./models/User');
const Event = require('./models/Event');
const bcrypt = require('bcryptjs');

(async () => {
  await connectDB();
  await User.deleteMany({});
  await Event.deleteMany({});

  const adminPass = await bcrypt.hash('Admin@123', 10);
  const orgPass = await bcrypt.hash('Organizer@123', 10);
  const userPass = await bcrypt.hash('User@123', 10);

  const [admin, organizer, user] = await User.create([
    { name: 'Admin', email: 'admin@ee.com', password: adminPass, role: 'admin' },
    { name: 'Organizer', email: 'org@ee.com', password: orgPass, role: 'organizer' },
    { name: 'User', email: 'user@ee.com', password: userPass, role: 'user' },
  ]);

  await Event.create([
    { title: 'Music Fest', description: 'Live concert', date: new Date(Date.now()+86400000), location: 'Delhi', category: 'Music', price: 499, organizer: organizer._id, capacity: 200 },
    { title: 'Tech Talk', description: 'Latest in AI', date: new Date(Date.now()+172800000), location: 'Noida', category: 'Tech', price: 0, organizer: organizer._id, capacity: 150 }
  ]);

  console.log('Seeded users and events');
  process.exit(0);
})();
