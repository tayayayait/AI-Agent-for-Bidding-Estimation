import { ShellHeader } from "./ShellHeader";

interface AppShellProps {
  children: React.ReactNode;
}

const AppShell = ({ children }: AppShellProps) => (
  <div className="flex flex-col min-h-screen bg-background">
    <ShellHeader />

    <main className="flex-1 overflow-auto bg-surface-2">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-6 h-full">{children}</div>
    </main>
  </div>
);

export default AppShell;
