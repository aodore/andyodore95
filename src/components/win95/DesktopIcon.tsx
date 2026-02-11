"use client";

interface DesktopIconProps {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
}

export function DesktopIcon({ label, icon, onClick }: DesktopIconProps) {
  return (
    <button
      type="button"
      className="group flex flex-col items-center gap-1 w-20 p-2 rounded-none border-2 border-transparent hover:bg-[var(--win-title-bg)] focus:outline-none focus:bg-[var(--win-title-bg)]"
      onClick={onClick}
    >
      <div className="w-10 h-10 flex items-center justify-center bg-[var(--win-silver)] win-raised text-[var(--win-black)] group-hover:bg-[var(--win-highlight)]">
        {icon}
      </div>
      <span className="text-xs text-center text-[var(--win-black)] font-normal max-w-full truncate group-hover:text-[var(--win-title-text)]">
        {label}
      </span>
    </button>
  );
}
