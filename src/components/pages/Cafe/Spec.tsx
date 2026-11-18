export default function Spec({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="border-b border-line py-4">
      <dt className="label">{label}</dt>
      <dd className="mt-1 font-medium">{value}</dd>
    </div>
  );
}
