import { LogOut } from 'lucide-react';
import { header } from '@/dictionaries/ar.json';
import { logoutAction } from '@/lib/actions/login';

export default function Logout({ route }: { route?: string }) {
  const logoutWithRoute = logoutAction.bind(null, route);

  return (
    <form action={logoutWithRoute}>
      <button
        type="submit"
        className="flex items-center gap-2 w-full text-right text-destructive p-2 text-sm hover:bg-destructive/10 rounded-sm transition-colors"
      >
        <LogOut className="w-4 h-4" />
        <span>{header.logout}</span>
      </button>
    </form>
  );
}
