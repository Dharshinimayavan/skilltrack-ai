import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function Input({ label, name, type = 'text', error, options, ...props }) {
  const [show, setShow] = useState(false);
  const secret = type === 'password';
  const common = { id: name, name, 'aria-invalid': Boolean(error), 'aria-describedby': error ? `${name}-error` : undefined, className: `h-11 w-full rounded-lg border bg-white px-3 text-navy ${error ? 'border-red-600' : 'border-slate-300'}`, ...props };
  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium">{label}</label>
      <div className="relative">
        {options
          ? <select {...common}><option value="">Select</option>{options.map((o) => <option key={o}>{o}</option>)}</select>
          : <input {...common} type={secret && show ? 'text' : type} />}
        {secret && <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute inset-y-0 right-0 px-3 text-muted">{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>}
      </div>
      {error && <p id={`${name}-error`} className="mt-1 text-sm text-red-700">{error}</p>}
    </div>
  );
}
