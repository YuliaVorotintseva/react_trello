import type { FC, ReactNode } from "react";

import { Header } from "../../components/Header/Header";

export type MainLayoutProps = {
  children: ReactNode;
};

export const MainLayout: FC<MainLayoutProps> = ({ children }) => (
  <>
    <Header />
    {children}
  </>
);
