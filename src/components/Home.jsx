import './Home.css';
import bannerImg from '../img/AvatarBanner.jpg';

const Home = () => {
  const cards = [
    { t: "O Caminho da Água", d: "Explore as profundezas de Pandora com o clã Metkayina." },
    { t: "Voo de Ikran", d: "A conexão neural necessária para dominar os céus." },
    { t: "A Floresta Viva", d: "A bioluminescência e o equilíbrio da natureza noturna." },
    { t: "Montanhas Flutuantes", d: "O fenômeno geológico que desafia a gravidade." },
    { t: "O Retorno da RDA", d: "A resistência Na'vi contra a exploração humana." },
    { t: "Espírito de Eywa", d: "A grande mãe que conecta todos os seres vivos." }
  ];

  return (
    <main className="home">
      <img src={bannerImg} alt="Banner Avatar" className="banner" />
      <div className="container">
        <section className="grid-news">
          {cards.map((c, i) => (
            <div key={i} className="card">
              <h3>{c.t}</h3>
              <p>{c.d}</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
};
export default Home;