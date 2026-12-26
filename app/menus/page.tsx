import type { Metadata } from "next";
import MenusClient from "./MenusClient";

export const metadata: Metadata = {
  alternates: {
    canonical: "/menus",
  },
};

export default function MenusPage() {
  return <MenusClient />;
}
