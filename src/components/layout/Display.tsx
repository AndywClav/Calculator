export function Display({ valueAll, value }: { valueAll: Array<string> | null, value: string | null }) {
  return (
    <div className="grid">
      <p>{valueAll}</p> 
      <p>{value || '0'}</p>
    </div>
  );
}
