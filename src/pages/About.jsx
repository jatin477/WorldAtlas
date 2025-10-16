import CountryFacts from "../api/countryData.json";

const About = () => {
  return (
    <section className="section-about container">
      <h2 className="container-title">
        Here are the Interesting Facts
        <br />
        we're proud of you
      </h2>

      <div className="gradient-cards">
        {CountryFacts.map((country) => {
          const { id, countryName, capital, population, interestingFact } =
            country;
          return (
            <div className="cards" key={id}>
              <div className="container-card bg-blue-box">
                <p className="card-title">{countryName}</p>
                <p>
                  <span className="card-descripition">Capital:</span>
                  {capital}
                </p>
                <p>
                  <span className="card-descripition">Population:</span>
                  {population}
                </p>
                <p>
                  <span className="card-descripition">interesting Facts:</span>
                  {interestingFact}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default About;
