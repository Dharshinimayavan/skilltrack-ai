import { Link } from 'react-router-dom';
import AuthForm from './AuthForm.jsx';
import { checkEmail } from '../../utils/validators.js';
export default function ForgotPassword() {
  return (
    <AuthForm key="forgot" title="Reset your password" action="Request reset" fields={[{ name: 'email', label: 'Email', type: 'email' }]} validate={checkEmail}
      onSubmit={() => 'Password reset isn’t available in this version, so no email was sent.'}>
      <Link to="/login">Back to log in</Link>
    </AuthForm>
  );
}
