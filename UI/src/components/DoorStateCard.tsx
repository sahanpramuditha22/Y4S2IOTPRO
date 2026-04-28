interface DoorStateCardProps {
  doorOpen: boolean;
}

export function DoorStateCard({ doorOpen }: DoorStateCardProps) {
  return (
    <div
      className={`
        absolute bottom-12 left-1/2 -translate-x-1/2 z-20
        bg-white p-6 rounded-2xl shadow-xl flex flex-col items-center gap-2 min-w-[200px] text-center border border-outline-variant/20 pointer-events-none
        ${doorOpen 
          ? 'border-primary/20 shadow-[0_4px_20px_rgba(58,140,92,0.12)]' 
          : ''}
      `}
    >
      <span
        className={`material-symbols-outlined text-3xl mb-1 ${doorOpen ? 'text-primary' : 'text-primary'}`}
        style={{ fontSize: '32px' }}
      >
        {doorOpen ? 'lock_open' : 'lock'}
      </span>
      <h4 className="font-headline text-xl text-on-surface">
        {doorOpen ? 'Door Open' : 'Door Closed'}
      </h4>
      <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">
        {doorOpen ? 'Lock Released • Monitoring' : 'Lock Engaged • Secured'}
      </p>
    </div>
  );
}
