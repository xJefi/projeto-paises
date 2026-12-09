import { useState, useEffect } from "react";
import axios from "axios";
import CountryCard from "../components/CountryCard";
function Home() {
  const [paises, setPaises] = useState([]);
  const [loading, setLoading] = useState(true); // Estado de carregamento
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  const fetchPaises = async (name = "") => {
    try {
      const URL = name
        ? `https://countries.dev/name/${encodeURIComponent(name)}`
        : "https://countries.dev/countries";

      const response = await axios.get(URL);
      setPaises(response.data);
    } catch (error) {
      console.error("Erro ao carregar países:", error);

      if (error.response?.status === 404) {
        setPaises([]);
        setError(null);
      } else {
        setError("Erro ao carregar países.");
        setPaises([]);
      }
    } finally {
      setLoading(false); // Atualiza o estado de carregamento para false
    }
  };

  useEffect(() => {
    fetchPaises();
  }, []);
  // Renderiza o indicador de carregamento

  const handleChange = (e) => {
    setSearch(e.target.value); // Atualiza o estado com o valor digitado
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchPaises(search);
  };

  if (loading) return <p>Carregando...</p>;
  if (error) return <p color="red">{error}</p>; // Exibe a mensagem de erro se houver
  if (paises.length === 0) return <p>Nenhum país encontrado</p>;

  return (
    <>
      <h1>Consulta de países</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          value={search}
          onChange={handleChange}
          placeholder="Buscar por nome..."
        />
        <button type="submit">Buscar País</button>
      </form>

      <div>
        {paises.map((pais) => (
          <CountryCard key={pais.alpha3Code} pais={pais} />
        ))}
      </div>
    </>
  );
}
export default Home;
