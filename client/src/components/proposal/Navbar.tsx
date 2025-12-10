import logoUrl from "@assets/Transparent_logo_compressed_1764658358042.png";

export function Navbar() {
  return (
    <header className="w-full py-6 flex justify-between items-center border-b border-primary/10 mb-12 no-print">
      <div className="flex items-center gap-3">
        <div className="relative group">
          <div className="absolute -inset-1 bg-primary/20 rounded-full blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
          <img 
            src={logoUrl} 
            alt="InfinityWork Logo" 
            className="h-10 relative" 
          />
        </div>
        <div className="flex flex-col">
          <span className="font-heading font-bold text-xl tracking-tight text-foreground">
            InfinityWork <span className="text-primary">IT Solutions</span>
          </span>
          <span className="text-xs text-muted tracking-wider uppercase">Infinite Tech. Limitless Solutions.</span>
        </div>
      </div>
      <div className="text-sm font-medium text-muted bg-primary/5 px-4 py-1.5 rounded-full border border-primary/10">
        Efficiency Audit Report
      </div>
    </header>
  );
}
