// "onImage" is the white pill that reads over any screenshot (cards, modal);
// elsewhere it follows the theme like the other pills.
export default function ActiveBadge({ className = "", id, onImage = false }: { className?: string; id?: string; onImage?: boolean }) {
  const look = onImage
    ? "border border-black/10 bg-white text-black shadow-sm"
    : "pill text-black dark:text-white";
  return (
    <span id={id} className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-semibold ${look} ${className}`}>
      <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald-500" />
      <span className="sr-only">Status: </span>
      Active
    </span>
  );
}
