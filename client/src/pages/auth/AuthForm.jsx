import { useState } from 'react';
import Input from '../../components/ui/Input.jsx';
import Button from '../../components/ui/Button.jsx';

export default function AuthForm({ title, fields, validate, onSubmit, action, children }) {
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ busy: false, error: '', success: '' });

  async function submit(e) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus({ busy: true, error: '', success: '' });
    try {
      const success = await onSubmit(form);
      setStatus({ busy: false, error: '', success: success || '' });
    } catch (err) {
      setStatus({ busy: false, error: err.status === 409 ? 'An account with this email already exists' : err.message, success: '' });
    }
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <h1 className="text-2xl font-bold">{title}</h1>
      {status.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{status.error}</p>}
      {status.success && <p role="status" className="rounded-lg bg-blue-50 p-3 text-sm text-blue-800">{status.success}</p>}
      {fields.map((f) => <Input key={f.name} {...f} value={form[f.name] || ''} error={errors[f.name]} onChange={(e) => setForm({ ...form, [f.name]: e.target.value })} />)}
      <Button type="submit" disabled={status.busy} className="w-full">{status.busy ? 'Please wait…' : action}</Button>
      <div className="flex flex-wrap justify-between gap-2 text-sm text-blue">{children}</div>
    </form>
  );
}
