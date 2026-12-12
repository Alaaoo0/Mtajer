import Classic from './classic';
import Bazaria from './bazaria';
import Flora from './flora';
import Voltix from './voltix';
import Fareeda from './fareeda';
import Abaq from './abaq';
import Sufra from './sufra';
import Nadra from './nadra';
import Dukkana from './dukkana';
import Laqta from './laqta';
import Farfoosha from './farfoosha';
import Nabd from './nabd';
import Rufoof from './rufoof';
import Watheer from './watheer';
import Qirat from './qirat';
import Silicon from './silicon';
import RuknAlmanzil from './rukn-almanzil';
import ArtWall from './artwall';

export const templateRegistry: Record<string, React.ComponentType<any>> = {
  classic: Classic,
  bazaria: Bazaria,
  flora: Flora,
  voltix: Voltix,
  fareeda: Fareeda,
  abaq: Abaq,
  sufra: Sufra,
  nadra: Nadra,
  dukkana: Dukkana,
  laqta: Laqta,
  farfoosha: Farfoosha,
  nabd: Nabd,
  rufoof: Rufoof,
  watheer: Watheer,
  qirat: Qirat,
  silicon: Silicon,
  'rukn-almanzil': RuknAlmanzil,
  artwall: ArtWall,
};
