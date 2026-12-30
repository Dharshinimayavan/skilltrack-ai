// DEMONSTRATION DATA ONLY
import bcrypt from 'bcrypt';
import mongoose from 'mongoose';
import { connectDB } from '../src/config/db.js';
import { User, Skill } from '../src/models/index.js';
await connectDB();
let u = await User.findOne({ email: 'alex@demo.com' });
u ||= await User.create({ name: 'Alex (Demo)', email: 'alex@demo.com', password: await bcrypt.hash('Demo@1234', 12), education: 'B.E Computer Science', interests: ['Web Development', 'Artificial Intelligence'] });
await Skill.deleteMany({ user: u.id });
const list = { Java: 2, Python: 1, HTML: 3, CSS: 2, JavaScript: 1, SQL: 2, 'Problem Solving': 2 };
await Skill.insertMany(Object.entries(list).map(([name, level]) => ({ user: u.id, name, level })));
console.log('Demo user ready');
await mongoose.disconnect();
