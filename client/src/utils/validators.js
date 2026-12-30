const email = (v) => /^\S+@\S+\.\S+$/.test(v || '') ? '' : 'Enter a valid email address';
const password = (v = '') => v.length >= 8 && v.length <= 72 ? '' : 'Use 8 to 72 characters';
const clean = (errors) => Object.fromEntries(Object.entries(errors).filter(([, v]) => v));
export const checkLogin = (f) => clean({ email: email(f.email), password: f.password ? '' : 'Enter your password' });
export const checkEmail = (f) => clean({ email: email(f.email) });
export const checkRegister = (f) => clean({
  name: f.name?.trim() ? '' : 'Enter your full name',
  email: email(f.email),
  password: password(f.password),
  confirmPassword: f.confirmPassword && f.confirmPassword === f.password ? '' : 'Passwords do not match',
  education: f.education ? '' : 'Choose your education level',
  occupation: f.occupation?.trim() ? '' : 'Enter your study or profession',
});
