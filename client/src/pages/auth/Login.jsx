import { Link } from 'react-router-dom';
import AuthForm from './AuthForm.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import { checkLogin } from '../../utils/validators.js';
const fields = [{ name: 'email', label: 'Email', type: 'email', autoComplete: 'email' }, { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password' }];
export default function Login() {
  const { signIn } = useAuth();
  return (
    <AuthForm key="login" title="Log in" action="Log in" fields={fields} validate={checkLogin} onSubmit={(f) => signIn('login', f, 'You’re logged in.')}>
      <Link to="/forgot-password">Forgot password?</Link><Link to="/register">Create an account</Link>
    </AuthForm>
  );
}
