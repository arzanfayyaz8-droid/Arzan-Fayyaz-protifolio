"use client";

import { useEffect, useState } from "react";
import Particles from "@tsparticles/react";
import { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function ParticlesBackground() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  if (!init) return null;

  return (
    <Particles
      className="absolute inset-0 z-0"
      options={{
        fullScreen: { enable: false },

        particles: {
          number: {
            value: 10, // 🔥 LESS = PREMIUM
          },

          color: {
            value: ["#a855f7", "#60a5fa", "#f472b6"],
          },

          shape: {
            type: "circle",
          },

          opacity: {
            value: 0.6, // 🔥 strong visible glow
          },

          size: {
            value: 12, // 🔥 BIG PARTICLES (your 10x request)
          },

          move: {
            enable: true,
            speed: 0.7, // smooth luxury motion
          },

          links: {
            enable: false, // ❌ no cheap lines
          },
        },

        detectRetina: true,
      }}
    />
  );
}