import type { Metadata } from "next";
import RandomClient from "./RandomClient";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: true,
  },
};

export default function RandomPage() {
  return <RandomClient />;
}
