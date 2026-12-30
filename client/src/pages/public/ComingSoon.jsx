import Button from '../../components/ui/Button.jsx';
export default function ComingSoon() {
  return (
    <section className="hero grid min-h-[75vh] place-items-center px-5 text-center text-white">
      <div>
        <h1 className="text-3xl font-bold">This page isn’t built yet</h1>
        <p className="mt-3 mb-8 text-slate-300">It may arrive in a later stage.</p>
        <Button to="/">Back to home</Button>
      </div>
    </section>
  );
}
