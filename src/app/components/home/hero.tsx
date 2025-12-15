import Footer from "../globe/footer";
import Navbar from "../globe/navbar";
import FindFlaw from "../product/sentia";

import HeaderHero from "../product/headerhero";
import WinningProbabilityReport from "../product/predictligitation";
import EntityRelationshipGraph from "../product/searchview";
import FileManager from "../product/filemanager";

export default function Hero() {
  return (
    <main>
      <Navbar/>
      <HeaderHero/>
      <WinningProbabilityReport/>
      <FindFlaw/>
      <EntityRelationshipGraph/>
      <FileManager/>
      <Footer/>
    </main>
  );
}
