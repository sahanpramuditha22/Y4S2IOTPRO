export default function Footer() {
  return (
    <footer className="min-h-10 py-3 px-4 sm:px-6 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 bg-surface border-t border-outline-variant/15 text-[9px] sm:text-[10px] font-label uppercase tracking-widest text-on-surface-variant shrink-0">
      <div className="text-center sm:text-left">All sensors online • Battery 98%</div>
      <div className="flex gap-4 sm:gap-6">
        <a href="#health" className="hover:text-primary transition-colors touch-manipulation">
          System Health
        </a>
        <a href="#support" className="hover:text-primary transition-colors touch-manipulation">
          Support
        </a>
      </div>
    </footer>
  );
}
