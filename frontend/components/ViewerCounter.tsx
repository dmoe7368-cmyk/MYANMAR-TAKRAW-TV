type ViewerCounterProps = { count: number };

export default function ViewerCounter({ count }: ViewerCounterProps) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-white/80" aria-live="polite">
      <span className="h-2 w-2 rounded-full bg-red-500" />
      {count.toLocaleString()} watching
    </span>
  );
}
