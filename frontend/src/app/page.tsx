"use client";

import dynamic from "next/dynamic";
import { dummyBoard } from "@/data/dummy-data";

const Board = dynamic(
  () => import("@/components/Board").then((mod) => mod.Board),
  { ssr: false },
);

export default function Home() {
  return <Board initialBoard={dummyBoard} />;
}
