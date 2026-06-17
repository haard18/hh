/** Tiny pixel-bar momentum chart. Pure divs, no chart lib. */
export function Sparkline({
  data,
  accent = "ink",
}: {
  data: number[];
  accent?: "red" | "ink";
}) {
  const max = Math.max(...data, 1);
  const bar = accent === "red" ? "bg-red-500" : "bg-[#1f1f1f]";
  return (
    <div className="flex h-7 items-end gap-[3px]" aria-hidden="true">
      {data.map((v, i) => (
        <span
          key={i}
          className={`w-[3px] ${bar} ${i === data.length - 1 ? "opacity-100" : "opacity-40"}`}
          style={{ height: `${Math.max((v / max) * 100, 8)}%` }}
        />
      ))}
    </div>
  );
}
