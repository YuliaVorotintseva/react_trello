import type { FC, ReactNode } from "react";

export type MainLayoutProps = {
  children: ReactNode;
};

export const MainLayout: FC<MainLayoutProps> = ({ children }) => (
  <>
    {children}
  </>
);
