import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import Accompagnements from "./pages/Accompagnements";
import Tarifs from "./pages/Tarifs";
import Stages from "./pages/Stages";
import AvisPage from "./pages/Avis";
import Contact from "./pages/Contact";
import Inscription from "./pages/Inscription";
import Introuvable from "./pages/Introuvable";
import ChoixUnivers from "./pages/ChoixUnivers";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<ChoixUnivers />} />
        {["kids", "college-lycee"].map(univers => <Route key={univers} path={univers}>
          <Route index element={<Accompagnements />} />
          <Route path="accompagnements" element={<Accompagnements />} />
          <Route path="tarifs" element={<Tarifs />} />
          <Route path="stages" element={<Stages />} />
          <Route path="avis" element={<AvisPage />} />
          <Route path="contact" element={<Contact />} />
          <Route path="inscription" element={<Inscription key={univers} />} />
        </Route>)}
        <Route path="/accompagnements" element={<Accompagnements />} />
        <Route path="/tarifs" element={<Tarifs />} />
        <Route path="/stages" element={<Stages />} />
        <Route path="/avis" element={<AvisPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/inscription" element={<Inscription />} />
        <Route path="*" element={<Introuvable />} />
      </Routes>
    </Layout>
  );
}
