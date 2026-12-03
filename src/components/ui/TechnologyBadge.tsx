interface TechnologyBadgeProps {
  name: string;
  role?: string;
}

export function TechnologyBadge({ name, role }: TechnologyBadgeProps) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-white px-4 py-3 shadow-2xs transition-all duration-200 hover:border-blue-600/30 hover:bg-blue-50/30">
      <div className="flex items-center gap-2.5">
        <span
          className="h-2 w-2 rounded-full bg-blue-600/80"
          aria-hidden="true"
        />
        <span className="font-display text-sm font-semibold text-slate-900">
          {name}
        </span>
      </div>
      {role ? (
        <span className="text-right text-xs text-slate-500">{role}</span>
      ) : null}
    </div>
  );
}
