import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Game from './pages/Game';
import MockGame from './pages/MockGame';
import PrychynaDariaGame from './pages/PrychynaDaria'; 
import TrudovaDaria from './pages/TrudovaDaria';
import ChernousValerii from './pages/ChernousValerii';
import KarpovaBohdana from './pages/KarpovaBohdana';
import NikolchenkoMaria from './pages/NikolchenkoMaria';
import UskovaOlexandra from './pages/UskovaOlexandra';
import KhomiakovOleksii from './pages/KhomiakovOleksii';
import LinkovOleksandr from './pages/LinkovOleksandr';
import OstapenkoRodion from './pages/OstapenkoRodion';
import KovtunOleksandra from './pages/KovtunOleksandra';
import MoshnenkoBohdanGame from './pages/MoshnenkoBohdan';
import PogoreletsElizaveta from './pages/PogoreletsElizaveta'
import SurmachVolodymyr from './pages/SurmachVolodymyr';
import VasylievaDaria from './pages/VasylievaDaria';
import KoptiaievaKateryna from './pages/KoptiaievaKateryna';
import SokyrkoAlbina from './pages/SokyrkoAlbina';
import ProkopenkoYevgeniy from './pages/ProkopenkoYevgeniy';
import RevaDenys from './pages/RevaDenys';
import KushnarovMykhailo from './pages/KushnarovMykhailo';
import IshchukDmytro from './pages/IshchukDmytro';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="game" element={<Game />} />
        <Route path="mock-game" element={<MockGame />} />
        <Route path="prychyna-daria" element={<PrychynaDariaGame />} />
        <Route path="trudova-daria" element={<TrudovaDaria />} />
        <Route path="chernous-valerii" element={<ChernousValerii />} />
        <Route path="karpova-bohdana" element={<KarpovaBohdana />} />
        <Route path="nikolchenko-maria" element={<NikolchenkoMaria />} />
        <Route path="uskova-olexandra" element={<UskovaOlexandra />} />
        <Route path="khomiakov-oleksii" element={<KhomiakovOleksii />} />
        <Route path="linkov-oleksandr" element={<LinkovOleksandr />} />
        <Route path="ostapenko-rodion" element={<OstapenkoRodion />} />
        <Route path="kovtun-oleksandra" element={<KovtunOleksandra />} />
        <Route path="moshnenko-bohdan" element={<MoshnenkoBohdanGame />} />
        <Route path="pogorelets-elizaveta" element={<PogoreletsElizaveta />} />
        <Route path="surmach-volodymyr" element={<SurmachVolodymyr />} />
        <Route path="vasylieva-daria" element={<VasylievaDaria />} />
        <Route path="koptiaieva-kateryna" element={<KoptiaievaKateryna />} />
        <Route path="sokyrko-albina" element={<SokyrkoAlbina />} />
        <Route path="prokopenko-yevgeniy" element={<ProkopenkoYevgeniy />} />
        <Route path="reva-denys" element={<RevaDenys />} />
        <Route path="kushnarov-mykhailo" element={<KushnarovMykhailo />} />
        <Route path="ishchuk-dmytro" element={<IshchukDmytro />} />
      </Route>
    </Routes>
  );
}

export default App;