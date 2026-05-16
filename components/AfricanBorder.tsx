const STRIPE_COLORS = [
  "bg-ghana-red",
  "bg-ghana-gold",
  "bg-ghana-green",
  "bg-ghana-black",
  "bg-ghana-gold",
  "bg-ghana-red",
  "bg-ghana-green",
  "bg-ghana-gold",
  "bg-ghana-black",
  "bg-ghana-red",
];

export default function AfricanBorder() {
  return (
    <div className="flex h-3 w-full overflow-hidden">
      {STRIPE_COLORS.map((color, i) => (
        <div key={i} className={`flex-1 ${color}`} />
      ))}
    </div>
  );
}
