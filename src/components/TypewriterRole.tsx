"use client";
import Typewriter from "typewriter-effect";

export function TypewriterRole() {
  return (
    <span style={{ color: "var(--brand-on-background-strong)" }}>
      <Typewriter
        options={{
          strings: [
            "Financial AI Platform Engineer",
            "Kubernetes Operator",
            "LLM & RAG Engineering",
            "Backend Platform Engineering",
            "Youth Leader",
          ],
          autoStart: true,
          loop: true,
          delay: 60,
          deleteSpeed: 30,
        }}
      />
    </span>
  );
}