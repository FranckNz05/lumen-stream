import type { Metadata } from "next";

export const metadata: Metadata = { title: "Mes favoris" };

export default function Layout({ children }: LayoutProps<"/favoris">) {
  return children;
}
