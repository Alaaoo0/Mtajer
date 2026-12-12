import Classic from './classic';
import Bazaria from './bazaria';
import Voltix from './voltix';
import Abaq from './abaq';
import Sufra from './sufra';
import Flora from './flora';
import Fareeda from './fareeda';
import Dukkana from './dukkana';
import Laqta from './laqta';
import Farfoosha from './farfoosha';
import Nabd from './nabd';
import Rufoof from './rufoof';
import Watheer from './watheer';
import Qirat from './qirat';
import Silicon from './silicon';
import RuknAlmanzil from './rukn-almanzil';
import Artwall from './artwall';
import Nadra from './nadra';

export const templateRegistry: Record<string, any> = {
  classic: Classic, bazaria: Bazaria, voltix: Voltix, abaq: Abaq, sufra: Sufra,
  flora: Flora, fareeda: Fareeda, dukkana: Dukkana, laqta: Laqta, farfoosha: Farfoosha,
  nabd: Nabd, rufoof: Rufoof, watheer: Watheer, qirat: Qirat, silicon: Silicon,
  'rukn-almanzil': RuknAlmanzil, artwall: Artwall, nadra: Nadra,
};
