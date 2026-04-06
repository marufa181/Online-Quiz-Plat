export default function Input({ label, error, id, ...props }) {
  return (
    <label className="field" htmlFor={id}>
      <span>{label}</span>
      <input id={id} className={error ? 'input input-error' : 'input'} {...props} />
      {error ? <small className="field-error">{error}</small> : null}
    </label>
  );
}
