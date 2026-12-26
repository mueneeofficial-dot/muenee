import type { Metadata } from "next";
import FavoritesClient from "./FavoritesClient";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: true,
  },
};

export default function FavoritesPage() {
  return <FavoritesClient />;
}
