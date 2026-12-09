const nomes = ["Isabela", "Cristian", "Rogelia", "Antonio", "Julia", "Carol"];

export default function Home() {
  return (
    <ul>
      {nomes.map((nome) => (
        <li key={nome}>{nome}</li>
      ))}
    </ul>
  );
}
