"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// A biblioteca fica fora do bundle inicial e só é baixada quando o confete
// for de fato renderizado.
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);
  const [terminou, setTerminou] = useState(false);

  useEffect(() => {
    if (terminou) return;
    // Respeita quem prefere menos animação: nem baixa a biblioteca.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const atualizar = () =>
      setTamanho({ width: window.innerWidth, height: window.innerHeight });

    // O confete não é essencial: começa quando o navegador estiver ocioso,
    // sem disputar a thread principal com a hidratação.
    const agendar = window.requestIdleCallback ?? ((fn) => setTimeout(fn, 1));
    const cancelar = window.cancelIdleCallback ?? clearTimeout;
    const id = agendar(atualizar, { timeout: 1000 });

    window.addEventListener("resize", atualizar);
    return () => {
      cancelar(id);
      window.removeEventListener("resize", atualizar);
    };
  }, [terminou]);

  // Ao fim da animação, desmonta o canvas (e o efeito remove o listener).
  if (!tamanho || terminou) return null;

  return (
    <Confetti
      width={tamanho.width}
      height={tamanho.height}
      recycle={false}
      numberOfPieces={500}
      onConfettiComplete={() => setTerminou(true)}
    />
  );
}
