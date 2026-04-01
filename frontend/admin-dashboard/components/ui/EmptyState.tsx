import { Inbox } from 'lucide-react';

interface EmptyStateProps {
  title?:   string;
  message?: string;
}

export default function EmptyState({
  title   = 'No records found',
  message = 'Nothing here yet.',
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <Inbox className="w-10 h-10 text-white/20 mb-3" />
      <p className="text-white/50 font-semibold">{title}</p>
      <p className="text-white/25 text-sm mt-1">{message}</p>
    </div>
  );
}
