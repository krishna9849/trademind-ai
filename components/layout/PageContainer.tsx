import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function PageContainer({ children }: Props) {
  return (
    <main className="flex-1 overflow-auto bg-zinc-950 p-6">
      {children}
    </main>
  );
}