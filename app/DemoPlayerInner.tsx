"use client";

import { Player } from "@remotion/player";
import { StargazeDemo } from "@/remotion/StargazeDemo";

export default function DemoPlayerInner() {
  return (
    <Player
      component={StargazeDemo}
      durationInFrames={210}
      fps={30}
      compositionWidth={1280}
      compositionHeight={720}
      autoPlay
      loop
      controls={false}
      style={{
        width: "100%",
        height: "100%",
      }}
    />
  );
}
