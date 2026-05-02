import { useState, useEffect } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
function Detalhes() {
  const { cca3 } = useParams();
  const [paises, setPaises] = useState([]);
  const [loading, setLoading] = useState(true); // Estado de carregamento
  const [error, setError] = useState(null);

  const fetchpaises = async () => {
    try {
      const response = await axios.get(
        `https://restcountries.com/v3.1/alpha/${cca3}`
      );
      setPaises(response.data);
    } catch (error) {
      console.error("Erro ao carregar usuários:", error);
      setError("Erro ao carregar usuários.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchpaises();
  }, [cca3]);

  if (loading) return <p>Carregando...</p>;

  if (error)
    return (
      <>
        <Link to="/" className="back-link">Voltar</Link>
        <p color="red">{error}</p>
      </>
    );

  if (paises.length === 0)
    return (
      <>
        <p>Nenhum país encontrado</p>
        <Link to="/" className="back-link">Voltar</Link>
      </>
    );
  return (
    <div className="card-detalhes">
      <Link to="/" className="back-link">Voltar</Link>
      {paises.map((pais) => (
        <div key={pais.cca3}>
          <img src={pais.flags.png} alt={pais.name.official} width={460} />
          <p>Nome: {pais.name.common}</p>
          <p>Capital: {pais.capital?.[0] || "Não informada"}</p>
          <p>Região: {pais.region}</p>
          <p>FIFA: {pais.fifa}</p>
        </div>
      ))}
    </div>
  );
}
export default Detalhes;
