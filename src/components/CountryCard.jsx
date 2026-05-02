import { Link } from "react-router-dom";

function CountryCard({ pais }) {
  return (
    <>
      <div className="card">
        <Link to={`/pais/${pais.cca3}`}>
          <img src={pais.flags.png} alt={pais.name.common} width={150} />
          <p>{pais.name.official}</p>
          <p>{pais.region}</p>
        </Link>
      </div>
    </>
  );
}

export default CountryCard;
