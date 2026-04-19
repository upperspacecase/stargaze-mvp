"use client";

import dynamic from "next/dynamic";

const DemoPlayerInner = dynamic(() => import("./DemoPlayerInner"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden
      style={{
        width: "100%",
        height: "100%",
        background: "#0F1534",
      }}
    />
  ),
});

export default function DemoPlayer() {
  return <DemoPlayerInner />;
}
