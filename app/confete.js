"use client";

import { useEffect, useState } from "react";

export default function Confete() {
  const [Confetti, setConfetti] = useState(null);
  const [tamanho, setTamanho] = useState(null);

  useEffect(() => {
    // Respeita quem prefere menos animação: nem baixa a biblioteca.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const atualizar = () =>
      setTamanho({ width: window.innerWidth, height: window.innerHeight });
    atualizar();
    window.addEventListener("resize", atualizar);

    // Carrega a biblioteca só depois da hidratação, fora do bundle inicial.
    let ativo = true;
    import("react-confetti").then((modulo) => {
      if (ativo) setConfetti(() => modulo.default);
    });

    return () => {
      ativo = false;
      window.removeEventListener("resize", atualizar);
    };
  }, []);

  if (!Confetti || !tamanho) return null;

  return (
    <Confetti
      width={tamanho.width}
      height={tamanho.height}
      recycle={false}
      numberOfPieces={500}
    />
  );
}
