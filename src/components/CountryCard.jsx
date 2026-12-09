import { Link } from "react-router-dom";

function CountryCard({ pais }) {
  return (
    <>
      <div className="card">
        <Link to={`/pais/${pais.alpha3Code}`}>
          <img src={pais.flags.png} alt={pais.name} width={150} />
          <p>{pais.name}</p>
          <p>{pais.region}</p>
        </Link>
      </div>
    </>
  );
}

export default CountryCard;
