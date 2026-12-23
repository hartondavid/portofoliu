export const persoana = {
  nume: "David Harton",
  // Câmpurile goale nu apar pe pagină ca linkuri.
  email: "davidharton14@gmail.com",
  linkedin: "",
};

export type Clip = {
  id: string;
  nume: string;
  produs: string;
  durata: string;
  titlu: string;
  idee: string;
  decizie: string;
  alt: string;
  animatii: number;
  credite: number;
  cadre?: { src: string; alt: string; text: string }[];
};

export const clipuri: Clip[] = [
  {
    id: "strop",
    nume: "Strop",
    produs: "rucsac",
    durata: "11 s",
    titlu: "Afară, potop. Înăuntru, uscat.",
    idee: "Valul lovește în prima secundă, când se decide dacă cineva rămâne. Răspunsul vine imediat după: rucsacul se deschide și puloverul e uscat.",
    decizie:
      "Cele două cadre pornesc din aceeași imagine de produs, iar strada din primul se vede prin geam în al doilea. Așa se citesc ca o singură poveste.",
    alt: "Un val de apă se sparge de un rucsac galben, pe o stradă ploioasă",
    animatii: 2,
    credite: 30,
    cadre: [
      { src: "/cadre/strop-1.jpg", alt: "Rucsacul galben închis, în ploaie", text: "Strada" },
      { src: "/cadre/strop-2.jpg", alt: "Rucsacul deschis pe masa unei cafenele", text: "Cafeneaua" },
    ],
  },
  {
    id: "cuib",
    nume: "Cuib",
    produs: "mobilă",
    durata: "10 s",
    titlu: "Toată camera, într-o cutie.",
    idee: "O cameră goală și o cutie închisă. Apoi covorul, fotoliul, lampa și raftul zboară la locul lor, fără nicio tăietură.",
    decizie:
      "Am fixat primul și ultimul cadru, cu pereții și lumina suprapuse exact. Generatorul a inventat doar drumul dintre ele.",
    alt: "Un fotoliu cărămiziu iese dintr-o cutie de carton, într-o cameră goală",
    animatii: 1,
    credite: 24,
    cadre: [
      { src: "/cadre/cuib-1.jpg", alt: "Camera goală, cu o cutie de carton", text: "Primul cadru" },
      { src: "/cadre/cuib-2.jpg", alt: "Aceeași cameră, mobilată", text: "Ultimul cadru" },
    ],
  },
  {
    id: "dospit",
    nume: "Dospit",
    produs: "cozonac",
    durata: "10,5 s",
    titlu: "Mici la stat. Mari la cozonac.",
    idee: "O echipă de brutari cât degetul termină un cozonac uriaș: unul cerne zahăr, altul dă cu glazură, altul trage nucile cu sania.",
    decizie:
      "Generatorul a adăugat singur un brutar, care apărea treptat în primele cadre. Am tăiat începutul, iar acum e în echipă de la prima imagine.",
    alt: "Brutari în miniatură lucrează pe un cozonac cu nucă",
    animatii: 1,
    credite: 24,
  },
  {
    id: "brumar",
    nume: "Brumar",
    produs: "cafea",
    durata: "15 s",
    titlu: "Afară, brumă. Înăuntru, cafea.",
    idee: "Fără surprize și fără grabă: boabe care cad, apă turnată, abur la o fereastră înghețată. Produsul apare abia la final.",
    decizie:
      "Punga a fost generată goală, iar eticheta am pus-o separat. Generatoarele greșesc des literele, iar numele unui produs trebuie să fie corect.",
    alt: "O ceașcă de cafea aburește lângă o fereastră cu flori de gheață",
    animatii: 3,
    credite: 45,
  },
];
