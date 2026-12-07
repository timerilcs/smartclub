import { Link } from "react-router-dom";
import { Sparkles, GraduationCap } from "lucide-react";

export default function ChoixUnivers() {
  return <section className="choix-univers">
    <div className="conteneur">
      <div className="choix-intro">
        <p className="surtitre !text-corail">Soutien scolaire · Tahiti</p>
        <h1>À chaque âge,<br /><span>son univers pour grandir.</span></h1>
        <p>Deux univers, une même envie : apprendre autrement et progresser ensemble.</p>
      </div>
      <div className="univers-portes">
        <Link to="/kids" className="univers-porte porte-kids">
          <img src="/images/groupe-kids.webp" alt="Les enfants de SmartClub Kids réunis au club" fetchPriority="high" />
          <div className="porte-contenu">
            <span className="porte-repere"><Sparkles aria-hidden="true" /> Les premières réussites</span>
            <h2>SmartClub <span>Kids</span></h2>
            <p>Devoirs, maths et français. Prendre confiance et apprendre avec plaisir, à son rythme.</p>
            <span className="porte-bouton">Entrer dans l’univers Kids</span>
          </div>
        </Link>
        <Link to="/college-lycee" className="univers-porte porte-ados">
          <img src="/images/sourires-table-etude.png" alt="Les collégiens et lycéens avec leur accompagnatrice" fetchPriority="high" />
          <div className="porte-contenu">
            <span className="porte-repere"><GraduationCap aria-hidden="true" /> Cap sur ses objectifs</span>
            <h2>SmartClub <span>Collège & Lycée</span></h2>
            <p>Comprendre, trouver sa méthode et gagner en autonomie. Du collège au baccalauréat.</p>
            <span className="porte-bouton">Entrer dans l’univers Collège & Lycée</span>
          </div>
        </Link>
      </div>
      <p className="choix-signature">Petits groupes · Accompagnement personnalisé · Confiance en soi</p>
    </div>
  </section>;
}
