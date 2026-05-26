const colors = {
  "Best Seller": "bg-orange-100 text-orange-700",
  "New": "bg-blue-100 text-blue-700",
  "Sale": "bg-red-100 text-red-700",
};

export default function Badge({ tag }) {
  if (!tag) return null;
  return (
    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${colors[tag] || "bg-gray-100 text-gray-600"}`}>
      {tag}
    </span>
  );
}
