// ===== 118 element: Sembol|Türkçe ad|Atom kütlesi =====
const RAW = "H|Hidrojen|1.008;He|Helyum|4.0026;Li|Lityum|6.94;Be|Berilyum|9.0122;B|Bor|10.81;C|Karbon|12.011;N|Azot|14.007;O|Oksijen|15.999;F|Flor|18.998;Ne|Neon|20.180;Na|Sodyum|22.990;Mg|Magnezyum|24.305;Al|Alüminyum|26.982;Si|Silisyum|28.085;P|Fosfor|30.974;S|Kükürt|32.06;Cl|Klor|35.45;Ar|Argon|39.948;K|Potasyum|39.098;Ca|Kalsiyum|40.078;Sc|Skandiyum|44.956;Ti|Titanyum|47.867;V|Vanadyum|50.942;Cr|Krom|51.996;Mn|Mangan|54.938;Fe|Demir|55.845;Co|Kobalt|58.933;Ni|Nikel|58.693;Cu|Bakır|63.546;Zn|Çinko|65.38;Ga|Galyum|69.723;Ge|Germanyum|72.630;As|Arsenik|74.922;Se|Selenyum|78.971;Br|Brom|79.904;Kr|Kripton|83.798;Rb|Rubidyum|85.468;Sr|Stronsiyum|87.62;Y|İtriyum|88.906;Zr|Zirkonyum|91.224;Nb|Niyobyum|92.906;Mo|Molibden|95.95;Tc|Teknesyum|98;Ru|Rutenyum|101.07;Rh|Rodyum|102.91;Pd|Paladyum|106.42;Ag|Gümüş|107.87;Cd|Kadmiyum|112.41;In|İndiyum|114.82;Sn|Kalay|118.71;Sb|Antimon|121.76;Te|Tellür|127.60;I|İyot|126.90;Xe|Ksenon|131.29;Cs|Sezyum|132.91;Ba|Baryum|137.33;La|Lantan|138.91;Ce|Seryum|140.12;Pr|Praseodim|140.91;Nd|Neodim|144.24;Pm|Prometyum|145;Sm|Samaryum|150.36;Eu|Evropiyum|151.96;Gd|Gadolinyum|157.25;Tb|Terbiyum|158.93;Dy|Disprosyum|162.50;Ho|Holmiyum|164.93;Er|Erbiyum|167.26;Tm|Tulyum|168.93;Yb|İterbiyum|173.05;Lu|Lütesyum|174.97;Hf|Hafniyum|178.49;Ta|Tantal|180.95;W|Tungsten|183.84;Re|Renyum|186.21;Os|Osmiyum|190.23;Ir|İridyum|192.22;Pt|Platin|195.08;Au|Altın|196.97;Hg|Cıva|200.59;Tl|Talyum|204.38;Pb|Kurşun|207.2;Bi|Bizmut|208.98;Po|Polonyum|209;At|Astatin|210;Rn|Radon|222;Fr|Fransiyum|223;Ra|Radyum|226;Ac|Aktinyum|227;Th|Toryum|232.04;Pa|Protaktinyum|231.04;U|Uranyum|238.03;Np|Neptünyum|237;Pu|Plütonyum|244;Am|Amerikyum|243;Cm|Küriyum|247;Bk|Berkelyum|247;Cf|Kaliforniyum|251;Es|Aynştaynyum|252;Fm|Fermiyum|257;Md|Mendelevyum|258;No|Nobelyum|259;Lr|Lavrensiyum|266;Rf|Rutherfordiyum|267;Db|Dubniyum|268;Sg|Seaborgiyum|269;Bh|Bohriyum|270;Hs|Hasyum|277;Mt|Meitneriyum|278;Ds|Darmstadtiyum|281;Rg|Röntgenyum|282;Cn|Kopernikyum|285;Nh|Nihonyum|286;Fl|Flerovyum|289;Mc|Moskovyum|290;Lv|Livermoryum|293;Ts|Tennessin|294;Og|Oganesson|294";

const CATS = {
  alkali: ["Alkali metal", "#ff8a65"], toprak: ["Toprak alkali metal", "#ffb74d"],
  gecis: ["Geçiş metali", "#64b5f6"], zayif: ["Zayıf metal", "#90a4ae"],
  yari: ["Yarı metal", "#aed581"], ametal: ["Ametal", "#4db6ac"],
  halojen: ["Halojen", "#f06292"], soygaz: ["Soygaz", "#ba68c8"],
  lantanit: ["Lantanit", "#fff176"], aktinit: ["Aktinit", "#e57373"]
};
const has = (a, z) => a.includes(z);
function catOf(z) {
  if (has([3, 11, 19, 37, 55, 87], z)) return "alkali";
  if (has([4, 12, 20, 38, 56, 88], z)) return "toprak";
  if (z >= 57 && z <= 71) return "lantanit";
  if (z >= 89 && z <= 103) return "aktinit";
  if (has([2, 10, 18, 36, 54, 86, 118], z)) return "soygaz";
  if (has([9, 17, 35, 53, 85, 117], z)) return "halojen";
  if (has([5, 14, 32, 33, 51, 52], z)) return "yari";
  if (has([1, 6, 7, 8, 15, 16, 34], z)) return "ametal";
  if (has([13, 31, 49, 50, 81, 82, 83, 84, 113, 114, 115, 116], z)) return "zayif";
  return "gecis";
}
function stateOf(z) {
  if (has([1, 2, 7, 8, 9, 10, 17, 18, 36, 54, 86], z)) return "Gaz";
  if (has([35, 80], z)) return "Sıvı";
  if (z >= 104) return "Bilinmiyor";
  return "Katı";
}
function pos(z) { // [satır, sütun]
  if (z == 1) return [1, 1]; if (z == 2) return [1, 18];
  if (z <= 10) return [2, z <= 4 ? z - 2 : z + 8];
  if (z <= 18) return [3, z <= 12 ? z - 10 : z];
  if (z <= 36) return [4, z - 18]; if (z <= 54) return [5, z - 36];
  if (z <= 56) return [6, z - 54]; if (z <= 71) return [9, z - 54];
  if (z <= 86) return [6, z - 68]; if (z <= 88) return [7, z - 86];
  if (z <= 103) return [10, z - 86]; return [7, z - 100];
}
function periodOf(z) { return z <= 2 ? 1 : z <= 10 ? 2 : z <= 18 ? 3 : z <= 36 ? 4 : z <= 54 ? 5 : z <= 86 ? 6 : 7; }
function groupOf(z) { const c = catOf(z); return (c == "lantanit" || c == "aktinit") ? null : pos(z)[1]; }

const EL = RAW.split(";").map((s, i) => {
  const [sym, name, mass] = s.split("|"), z = i + 1;
  return { z, sym, id: sym.toLowerCase(), name, mass: parseFloat(mass), cat: catOf(z), state: stateOf(z), period: periodOf(z), group: groupOf(z), pos: pos(z) };
});
const byId = id => EL.find(e => e.id === (id || "").toLowerCase());

// ===== Elemente özel açıklamalar (istediğin kadar ekle) =====
// Yazmadığın elementlerde otomatik açıklama görünür.
const DETAILS = {
  h: { aciklama: "Evrendeki en bol ve en hafif elementtir. Yıldızların ana yakıtıdır. Renksiz, kokusuz ve yanıcı bir gazdır.", kullanim: "Amonyak üretimi, roket yakıtı, yakıt pilleri." },
  o: { aciklama: "Canlıların solunumu için gereklidir. Yanma olayını destekler, ancak kendisi yanmaz. Havanın yaklaşık %21'ini oluşturur.", kullanim: "Solunum cihazları, çelik üretimi, su arıtma." },
  fe: { aciklama: "Yer kabuğunda en çok bulunan metallerden biridir. Mıknatıs tarafından çekilir ve havada paslanır. Kanda oksijen taşıyan hemoglobinin yapısında bulunur.", kullanim: "Çelik üretimi, inşaat, makineler, taşıtlar." }
};

function autoText(e) {
  const g = e.group ? `${e.group}. grupta` : `${CATS[e.cat][0].toLowerCase()} serisinde`;
  return `${e.name} (${e.sym}), atom numarası ${e.z} olan bir ${CATS[e.cat][0].toLowerCase()}dir. Periyodik tabloda ${e.period}. periyotta, ${g} yer alır. Oda koşullarında ${e.state.toLowerCase()} halde bulunur.`;
}
