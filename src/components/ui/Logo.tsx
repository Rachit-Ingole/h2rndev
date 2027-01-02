export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline text-[1.375rem] font-bold leading-none tracking-[-0.03em] ${className}`}>
      H
      <span className="relative top-[0.22em] mx-px font-hand text-[0.78em] text-pen">2</span>
      RN
    </span>
  );
}
