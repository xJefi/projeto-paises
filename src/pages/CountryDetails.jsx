import { useState, useEffect } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
function Detalhes() {
  const { alpha3Code } = useParams();
  const [pais, setPais] = useState([]);
  const [loading, setLoading] = useState(true); // Estado de carregamento
  const [error, setError] = useState(null);

  const fetchpais = async () => {
    try {
      const response = await axios.get(
        `https://countries.dev/alpha/${alpha3Code}`
      );
      setPais(response.data);
    } catch (error) {
      console.error("Erro ao carregar país:", error);
      setError("Erro ao carregar país.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchpais();
  }, [alpha3Code]);

  if (loading) return <p>Carregando...</p>;

  if (error)
    return (
      <>
        <Link to="/" className="back-link">Voltar</Link>
        <p color="red">{error}</p>
      </>
    );

  if (pais.length === 0)
    return (
      <>
        <p>Nenhum país encontrado</p>
        <Link to="/" className="back-link">Voltar</Link>
      </>
    );
  return (
    <div className="card-detalhes">
      <Link to="/" className="back-link">Voltar</Link>
      
        <div>
          <img src={pais.flags.png} alt={pais.name} width={460} />
          <p>Nome: {pais.name}</p>
          <p>Capital: {pais.capital || "Não informada"}</p>
          <p>Região: {pais.region}</p>
          <p>FIFA: {pais.cioc}</p>
        </div>

    </div>
  );
}
export default Detalhes;
