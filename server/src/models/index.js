import mongoose from 'mongoose';
const { Schema, model } = mongoose;
const user = { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true };
const opts = { timestamps: true };

export const User = model('User', new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  education: String, occupation: String, college: String, degree: String,
  specialization: String, year: String, experience: String, careerGoal: String,
  interests: [String],
  theme: { type: String, default: 'dark' },
  notifications: { type: Boolean, default: true },
}, opts));

const skill = new Schema({
  user, name: { type: String, required: true, trim: true, maxlength: 60 },
  category: { type: String, default: 'Other' },
  level: { type: Number, required: true, min: 1, max: 4 },
}, opts);
skill.index({ user: 1, name: 1 }, { unique: true, collation: { locale: 'en', strength: 2 } });
export const Skill = model('Skill', skill);

export const Assessment = model('Assessment', new Schema({ user, overall: Number, readiness: Number, feedback: String }, opts));
export const CareerRecommendation = model('CareerRecommendation', new Schema({ user, results: [Object] }, opts));
export const LearningRoadmap = model('LearningRoadmap', new Schema({
  user, careerId: String,
  phases: [{ topic: String, description: String, resource: String, weeks: Number, difficulty: String, completed: Boolean }],
}, opts));
export const Progress = model('Progress', new Schema({ user, type: String, detail: String }, opts));
