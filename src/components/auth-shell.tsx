import type { ReactNode } from 'react';
import { authOrgLabel } from '../lib/auth-config';
import { APP_VERSION } from '../lib/app-version';

interface AuthShellProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function AuthShell({ title, subtitle, children, footer }: AuthShellProps) {
  const orgLabel = authOrgLabel();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#f8fafc] px-6 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white p-1.5 shadow-sm">
            <img src="/GrokImage.jpg" alt="" className="h-full w-full object-contain" />
          </div>
          <div>
            <p className="font-meritly text-lg font-semibold text-slate-900">Meritly</p>
            <p className="text-xs text-slate-500">Compensation planning</p>
          </div>
        </div>

        <div className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h1>
          <p className="mt-2 text-sm text-slate-600">{subtitle}</p>
          {orgLabel && <p className="mt-2 text-sm font-medium text-indigo-700">{orgLabel}</p>}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">{children}</div>

        {footer && <div className="mt-6">{footer}</div>}

        <p className="mt-8 text-center text-xs text-slate-400">v{APP_VERSION}</p>
      </div>
    </div>
  );
}
