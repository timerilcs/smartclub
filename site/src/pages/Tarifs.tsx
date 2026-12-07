import { Link } from "react-router-dom";
import { EnTetePage, AppelAction } from "@/components/Blocs";
import { ListeGroupes } from "@/components/Groupes";
import { useForfaits, xpf } from "@/lib/data";

import { useUnivers } from "@/lib/univers";

const DEFAUT = [
  { id_forfait: 1, nom: "Kids – 1 séance/sem.", designation: "", prix: 15000 },
  { id_forfait: 2, nom: "Kids – 2 séances/sem.", designation: "", prix: 25000 },
  { id_forfait: 3, nom: "Kids – 3 séances/sem.", designation: "", prix: 36000 },
  { id_forfait: 4, nom: "Collège & Lycée", designation: "", prix: 18000 },
];

export default function Tarifs() {
  const { data } = useForfaits();
  const univers = useUnivers();
  const forfaits = data.length ? data : DEFAUT;
  const kids = forfaits.filter(f => /kids/i.test(f.nom));
  const autres = forfaits.filter(f => !/kids/i.test(f.nom));
  return (
    <>
      <EnTetePage image="/images/salle-verte.webp" couleur="lagon" sur={univers.actif ? `${univers.nom} · Tarifs & horaires` : "Tarifs & horaires"} titre={<>Des tarifs <span className="surligne">clairs</span>, par période de 5 semaines.</>}
        intro={univers.actif && univers.kids ? "Des séances de 1h30, une à trois fois par semaine, au rythme du calendrier scolaire." : "Des séances de 1h ou de 1h30 selon le créneau, au rythme du calendrier scolaire. Cours particuliers également disponibles."} />
      <div className="conteneur pt-10">
        <p className="rounded-2xl bg-corail-clair p-6 text-center text-lg font-bold">Avantage famille : −15 % sur le deuxième enfant.</p>
      </div>
      <section className={`conteneur grid items-start gap-8 py-20 ${univers.actif ? "max-w-4xl" : "lg:grid-cols-[1.3fr_1fr]"}`}>
        {(!univers.actif || univers.kids) && <div className="carte bg-corail-clair">
          <span className="etiquette">Primaire</span>
          <h2 className="mt-4 text-3xl font-bold">SmartClub Kids</h2>
          <div className="mt-6 divide-y-[1.5px] divide-dashed divide-encre/20">
            {kids.map(f => (
              <div key={f.id_forfait} className="flex items-baseline justify-between gap-4 py-4">
                <span className="text-lg">{f.nom.replace(/^Kids\s*[–-]\s*/i, "")}</span>
                <span className="font-display text-2xl font-bold">{xpf(Number(f.prix))}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-encre/60">Séances de 1h30 · groupes de 4 à 5 élèves</p>
          <Link to={univers.lien("/inscription")} className="btn-corail mt-6">Inscrire mon enfant</Link>
        </div>}
        {(!univers.actif || !univers.kids) && <div className="space-y-8">
          {autres.map(f => (
            <div key={f.id_forfait} className="carte bg-lagon-clair">
              <span className="etiquette">Collège & Lycée</span>
              <h2 className="mt-4 text-3xl font-bold">{f.nom}</h2>
              <p className="mt-5 font-display text-5xl font-extrabold">{xpf(Number(f.prix))}</p>
              <p className="mt-1 text-encre/60">par période de 5 semaines · 1 séance de 1h30 / semaine</p>
            </div>
          ))}
          <div className="carte bg-lagon-clair">
            <span className="etiquette">Mathématiques · Collège</span>
            <h2 className="mt-4 text-3xl font-bold">Le créneau d’une heure</h2>
            <p className="mt-5 font-display text-5xl font-extrabold">{xpf(12500)}</p>
            <p className="mt-2 text-encre/70">par période de 5 semaines · 1 séance de 1h / semaine, le samedi</p>
          </div>
          <div className="carte">
            <span className="etiquette">Individuel · 1–1</span>
            <h2 className="mt-4 text-3xl font-bold">Cours particuliers</h2>
            <p className="mt-5 font-display text-5xl font-extrabold">{xpf(5000)}<span className="font-sans text-xl"> / h</span></p>
            <p className="mt-2 text-encre/70">Un accompagnement individuel, sur rendez-vous.</p>
          </div>
          <Link to={univers.lien("/inscription")} className="btn-corail w-full">Demander une inscription</Link>
        </div>}
      </section>
      <section className="conteneur pb-10">
        <h2 className="mb-2 text-4xl font-bold">Horaires des groupes</h2>
        <p className="mb-8 text-lg text-encre/70">Le planning hebdomadaire du club. Contactez-nous pour connaître les places disponibles.</p>
        <PlanningHebdomadaire />
        <div className="mt-6 rounded-2xl bg-corail-clair p-6">
          <h3 className="text-2xl">Ramassage scolaire</h3>
          <p className="mt-2 text-lg">Disponible le mercredi et le vendredi.</p>
          <Link to={univers.lien("/contact")} className="mt-3 inline-block font-bold underline decoration-encre/30 underline-offset-4">Nous contacter pour les modalités du ramassage</Link>
        </div>
        <h3 className="mb-4 mt-12 text-2xl">Groupes ouverts à l’inscription</h3>
        <ListeGroupes filtre={g => univers.actif ? g.id_camp === univers.formule : g.id_camp !== 3} vide="Les créneaux de la prochaine période seront bientôt publiés. Inscrivez-vous et nous vous proposerons l'horaire le plus adapté." />
      </section>
      <AppelAction />
    </>
  );
}

function PlanningHebdomadaire() {
  const univers = useUnivers();
  const plannings = [
    { titre: "Soutien scolaire & français", lignes: [
      ["Lundi", "13h30–15h", "CE1 – 6ème"],
      ["Lundi", "15h–16h30", "CE1 – 6ème"],
      ["Mercredi", "13h30–15h", "CE1 – 6ème"],
      ["Mercredi", "15h–16h30", "Français collège"],
      ["Vendredi", "12h30–14h", "CE1 – 6ème"],
      ["Vendredi", "14h–15h30", "Français collège"],
    ] },
    { titre: "Mathématiques", lignes: [
      ["Mardi", "15h–16h30", "Terminale · spécialité mathématiques — nouveau créneau"],
      ["Mercredi", "13h30–16h30", "Groupes collège et lycée"],
      ["Jeudi", "16h30–18h", "Lycée"],
      ["Vendredi", "12h30–15h30", "Deux groupes collège"],
      ["Samedi", "8h–12h", "Collège (1h), puis deux groupes lycée"],
    ] },
  ];
  const selection = plannings.map((p, index) => ({ ...p, lignes: p.lignes.filter(l => !univers.actif || (univers.kids ? index === 0 && l[2] !== "Français collège" : index === 1 || l[2] === "Français collège")) })).filter(p => p.lignes.length);
  return <div className={`grid items-start gap-8 ${selection.length > 1 ? "lg:grid-cols-2" : ""}`}>
    {selection.map(planning => <div key={planning.titre} className="overflow-hidden rounded-3xl bg-white shadow-carte">
      <h3 className="bg-encre px-6 py-5 text-2xl text-white">{planning.titre}</h3>
      <ul className="divide-y divide-encre/10">
        {planning.lignes.map(([jour, horaire, groupe]) => <li key={`${jour}-${horaire}`} className="px-6 py-4">
          <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 font-extrabold"><span>{jour}</span><span className="text-lagon-fonce">{horaire}</span></div>
          <p className="mt-1 text-encre/70">{groupe}</p>
        </li>)}
      </ul>
      {planning.titre === "Mathématiques" && <p className="bg-lagon-clair px-6 py-4 text-sm">Les plages indiquées regroupent plusieurs séances, sauf le jeudi. L’horaire de votre groupe est confirmé à l’inscription.</p>}
    </div>)}
  </div>;
}
