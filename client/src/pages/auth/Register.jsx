import { Link } from 'react-router-dom';
import AuthForm from './AuthForm.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import { checkRegister } from '../../utils/validators.js';
const fields = [
  { name: 'name', label: 'Full name', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'new-password' },
  { name: 'confirmPassword', label: 'Confirm password', type: 'password', autoComplete: 'new-password' },
  { name: 'education', label: 'Education level', options: ['High school', 'Diploma', 'Undergraduate', 'Postgraduate', 'Other'] },
  { name: 'occupation', label: 'Current study or profession' },
];
export default function Register() {
  const { signIn } = useAuth();
  return (
    <AuthForm key="register" title="Create your account" action="Create account" fields={fields} validate={checkRegister} onSubmit={(f) => signIn('register', f, 'Your account was created.')}>
      <Link to="/login">Already have an account? Log in</Link>
    </AuthForm>
  );
}
