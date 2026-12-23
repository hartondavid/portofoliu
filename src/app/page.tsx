import { Player } from "@/components/Player";
import { clipuri, persoana } from "@/site";

const nume = new Intl.ListFormat("ro").format(clipuri.map((c) => c.nume));

export default function Pagina() {
  return (
    <>
      <header className="deschidere">
        <div className="intro">
          <p className="nume">{persoana.nume}</p>
          <h1>Clipuri scurte care arată produsul, nu doar îl laudă.</h1>
          <p className="rezumat">
            Sunt dezvoltator web și fac clipuri verticale de produs, de la idee la montaj, cu imagini generate cu AI.
          </p>
        </div>
        <nav className="coperte" aria-label="Clipuri">
          {clipuri.map((c) => (
            <a key={c.id} href={`#${c.id}`}>
              <img src={`/clipuri/${c.id}.jpg`} alt="" width={900} height={1600} />
              <span>
                {c.nume}, {c.produs}
              </span>
            </a>
          ))}
        </nav>
      </header>

      <main>
        {clipuri.map((c) => (
          <section key={c.id} id={c.id} className={`clip ${c.id}`} aria-labelledby={`${c.id}-titlu`}>
            <Player id={c.id} nume={c.nume} durata={c.durata} alt={c.alt} />
            <div className="poveste">
              <p className="produs">
                {c.nume}, {c.produs}
              </p>
              <h2 id={`${c.id}-titlu`}>{c.titlu}</h2>
              <p>{c.idee}</p>
              <p>{c.decizie}</p>
              {c.cadre && (
                <ul className="cadre">
                  {c.cadre.map((k) => (
                    <li key={k.src}>
                      <img src={k.src} alt={k.alt} width={600} height={1067} loading="lazy" />
                      {k.text}
                    </li>
                  ))}
                </ul>
              )}
              <p className="cost">
                {c.animatii === 1 ? "O animație" : `${c.animatii} animații`} în Google Flow, {c.credite} de credite.
              </p>
            </div>
          </section>
        ))}

        <section className="lucru" aria-labelledby="lucru-titlu">
          <h2 id="lucru-titlu">Cum lucrez</h2>
          <div>
            <p>
              Aleg ideea și mesajul din primele secunde, apoi fac imaginile de produs. Animez doar cadrele care merită și
              verific fiecare rezultat: mâini, litere, forma produsului.
            </p>
            <p>
              Textele, etichetele și montajul le pun separat, din scripturi, așa că o variantă nouă se face
              repede. La scenariu și montaj lucrez cu un asistent AI; alegerile sunt ale mele.
            </p>
            <p>
              {nume} sunt branduri inventate pentru acest portofoliu. Imaginile și animațiile sunt
              generate cu AI.
            </p>
          </div>
        </section>
      </main>

      <footer className="contact">
        <h2>Ai un produs de arătat sau un loc în echipă?</h2>
        {persoana.email ? (
          <a className="scrie" href={`mailto:${persoana.email}`}>
            {persoana.email}
          </a>
        ) : (
          <p className="scrie">Adresa de email urmează</p>
        )}
        {persoana.linkedin && <a href={persoana.linkedin}>LinkedIn</a>}
      </footer>
    </>
  );
}
