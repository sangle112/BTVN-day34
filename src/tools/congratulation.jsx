import confetti from "canvas-confetti";

export default function congratulation() {
  confetti({
    particleCount: 150,
    spread: 80,
    origin: { y: 0.6 },
  });
}
