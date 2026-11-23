/** The logo tile's four blurples, as a backdrop: a big main area with lighter patches in two corners */
export function TileBackdrop({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`absolute inset-0 overflow-hidden bg-tile-1 ${className}`}>
      <div className="absolute right-0 top-0 h-[22%] max-h-[140px] w-[38%] rounded-bl-[44px] bg-tile-2" />
      <div className="absolute bottom-0 left-0 h-[28%] max-h-[180px] w-[48%] rounded-tr-[44px] bg-tile-3" />
      <div className="absolute bottom-0 right-0 h-[28%] max-h-[180px] w-[52%] bg-tile-4" />
    </div>
  );
}
