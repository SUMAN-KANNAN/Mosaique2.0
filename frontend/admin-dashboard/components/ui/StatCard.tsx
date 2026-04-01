import { clsx } from 'clsx';

interface StatCardProps {
  label:  string;
  value:  string | number;
  icon:   React.ElementType;
  color:  'teal' | 'green' | 'yellow' | 'red' | 'purple' | 'blue' | 'orange';
  delta?: string;
  deltaUp?: boolean;
}

const COLOR_MAP = {
  teal:   { bg: 'bg-admin-teal/10',   border: 'border-admin-teal/20',   text: 'text-admin-teal'   },
  green:  { bg: 'bg-admin-green/10',  border: 'border-admin-green/20',  text: 'text-admin-green'  },
  yellow: { bg: 'bg-admin-yellow/10', border: 'border-admin-yellow/20', text: 'text-admin-yellow' },
  red:    { bg: 'bg-admin-red/10',    border: 'border-admin-red/20',    text: 'text-admin-red'    },
  purple: { bg: 'bg-admin-purple/10', border: 'border-admin-purple/20', text: 'text-admin-purple' },
  blue:   { bg: 'bg-admin-blue/10',   border: 'border-admin-blue/20',   text: 'text-admin-blue'   },
  orange: { bg: 'bg-admin-orange/10', border: 'border-admin-orange/20', text: 'text-admin-orange' },
};

export default function StatCard({ label, value, icon: Icon, color, delta, deltaUp }: StatCardProps) {
  const c = COLOR_MAP[color];
  return (
    <div className="stat-card">
      <div>
        <p className="text-xs uppercase tracking-wider mb-1" style={{ color: '#94A8BE' }}>{label}</p>
        <p className="text-2xl font-bold" style={{ color: '#1A2D42' }}>{value}</p>
        {delta && (
          <p className={clsx('text-xs mt-1', deltaUp ? 'text-admin-green' : 'text-admin-red')}>
            {deltaUp ? '▲' : '▼'} {delta}
          </p>
        )}
      </div>
      <div className={clsx('w-10 h-10 rounded-xl flex items-center justify-center border shrink-0', c.bg, c.border)}>
        <Icon className={clsx('w-5 h-5', c.text)} />
      </div>
    </div>
  );
}
