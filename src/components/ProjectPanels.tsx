import type { CSSProperties } from "react";

/* Panely nových projektů ve společné šabloně (public/sablona-projektu.css, prefix pj-).
   Převedeno z podkladů 1_nove-projekty/<projekt>/panel/<projekt>.html (prosinec 2026). */

const lazyImg = { decoding: "async", loading: "lazy" } as const;

export function TarlievaPanel() {
  return (
    <div className="pj is-open" id="tarlieva-overlay" style={{ "--pj-accent": "#4D124C" } as CSSProperties} role="dialog" aria-modal="true" aria-label="Tarlieva">
      <a className="pj-close" href="#projekty" data-project-close="" aria-label="Zavřít projekt">×</a>
      <div className="pj-sheet">
        <div className="pj-wrap">

          <div className="pj-top">
            <span className="pj-label">Projekty / Tarlieva</span>
            <span className="pj-label">Slow fashion</span>
          </div>

          {/* HERO */}
          <header className="pj-hero">
            <div>
              <div className="pj-eyebrow pj-label">Brand identity · 2026</div>
              <h2 className="pj-title">Tarlieva</h2>
              <p className="pj-lead">Vizuální identita pro značku ručně šitého oblečení. Poctivé řemeslo, pomalá móda a nadčasová ženskost.</p>
              <dl className="pj-facts">
                <div><dt>Klient</dt><dd>Tarlieva</dd></div>
                <div><dt>Obor</dt><dd>Ručně šité oblečení</dd></div>
                <div><dt>Rok</dt><dd>2026</dd></div>
                <div><dt>Rozsah</dt><dd>Logo, tiskoviny, sociální sítě</dd></div>
              </dl>
            </div>
            <figure className="pj-cover">
              <img src="/images/tarlieva-vizitky.webp" alt="Vizitky Tarlieva" width={1536} height={1024} {...lazyImg} />
            </figure>
          </header>

          {/* 01 ZADÁNÍ */}
          <section className="pj-sec">
            <div className="pj-sec-head"><span className="pj-label"><b>01</b></span><span className="pj-label">Zadání</span></div>
            <div>
              <h3 className="pj-h2">Značka, která je stejně jemná a poctivá jako kousky, které šije.</h3>
              <p className="pj-text">Ústředním motivem identity je příze, symbol trpělivosti a ruční práce, propletená s jemnými florálními prvky. Kromě loga, barev a písma jsme připravili tiskoviny k objednávkám a šablony pro Instagram, které si klientka sama upravuje v Canvě.</p>
            </div>
          </section>

          {/* 02 LOGO */}
          <section className="pj-sec">
            <div className="pj-sec-head"><span className="pj-label"><b>02</b></span><span className="pj-label">Logo</span></div>
            <div>
              <h3 className="pj-h2">Iniciála T propletená nití, která přechází v&nbsp;květinu.</h3>
              <p className="pj-text">Monogram funguje jako autorská pečeť. Vodorovné logo staví na elegantním serifovém písmu, kterým prochází linie příze a spojuje celý název.</p>
              <div className="pj-media">
                <div className="pj-logos">
                  <div className="pj-tile"><span className="pj-label">Monogram</span><img src="/images/tarlieva-monogram.webp" alt="Tarlieva monogram" style={{ maxHeight: "120px" }} width={1000} height={992} {...lazyImg} /></div>
                  <div className="pj-tile pj-tile--wide"><span className="pj-label">Logo</span><img src="/images/tarlieva-logo.webp" alt="Tarlieva logo" width={2000} height={461} {...lazyImg} /></div>
                </div>
                <div className="pj-variants pj-variants--square">
                  <img src="/images/tarlieva-varianta-1.webp" alt="Kompletní logo na tmavé" width={1080} height={1080} {...lazyImg} />
                  <img src="/images/tarlieva-varianta-2.webp" alt="Kompletní logo na světlé" width={1080} height={1080} {...lazyImg} />
                  <img src="/images/tarlieva-varianta-3.webp" alt="Monogram na tmavé" width={1000} height={992} {...lazyImg} />
                  <img src="/images/tarlieva-varianta-4.webp" alt="Monogram na světlé" width={1000} height={992} {...lazyImg} />
                </div>
              </div>
            </div>
          </section>

          {/* 03 BARVY, PÍSMO & PRVKY */}
          <section className="pj-sec">
            <div className="pj-sec-head"><span className="pj-label"><b>03</b></span><span className="pj-label">Barvy, písmo &amp; prvky</span></div>
            <div>
              <h3 className="pj-h2">Hluboká švestka a jemné levandulové tóny.</h3>
              <div className="pj-media">
                <div className="pj-colors" style={{ "--pj-colors": "4" } as CSSProperties}>
                  <div className="pj-color"><i style={{ background: "#4D124C" }}></i><b>Deep Plum</b><span>#4D124C<br />primární</span></div>
                  <div className="pj-color"><i style={{ background: "#EBD6FF" }}></i><b>Soft Lilac</b><span>#EBD6FF<br />primární</span></div>
                  <div className="pj-color"><i style={{ background: "#E8DFEE" }}></i><b>Cloud Silk</b><span>#E8DFEE<br />doplňková</span></div>
                  <div className="pj-color"><i style={{ background: "#DBC2ED" }}></i><b>Dusty Lavender</b><span>#DBC2ED<br />doplňková</span></div>
                </div>
              </div>
              <div className="pj-media pj-types">
                <div className="pj-type">
                  <img className="pj-type-img" src="/images/tarlieva-font-qellia.webp" alt="Qellia" width={879} height={234} {...lazyImg} />
                  <div><div className="pj-type-role">Akcentové písmo</div><div className="pj-type-name">Qellia</div><div className="pj-type-chars">Bold, prostrkání 10 %. Nadpisy a krátká hesla.</div></div>
                </div>
                <div className="pj-type">
                  <div className="pj-type-aa" style={{ fontFamily: "Futura,'Jost',sans-serif", fontWeight: "500" }}>Aa</div>
                  <div><div className="pj-type-role">Primární písmo</div><div className="pj-type-name" style={{ fontFamily: "Futura,'Jost',sans-serif" }}>Futura</div><div className="pj-type-chars" style={{ fontFamily: "Futura,'Jost',sans-serif", letterSpacing: ".15em" }}>AÁBCČDĎEÉĚFGHIÍJKLMNŇOÓPRŘSŠTŤUÚŮVYÝZŽ 0123456789</div></div>
                </div>
                <div className="pj-type">
                  <div className="pj-type-aa" style={{ fontFamily: "'EB Garamond',Garamond,serif", fontWeight: "500" }}>Aa</div>
                  <div><div className="pj-type-role">Sekundární písmo</div><div className="pj-type-name" style={{ fontFamily: "'EB Garamond',Garamond,serif" }}>EB Garamond</div><div className="pj-type-chars" style={{ fontFamily: "'EB Garamond',Garamond,serif", letterSpacing: ".15em" }}>AÁBCČDĎEÉĚFGHIÍJKLMNŇOÓPRŘSŠTŤUÚŮVYÝZŽ 0123456789</div></div>
                </div>
              </div>
              <div className="pj-elements">
                <div className="pj-tile pj-tile--fill"><img src="/images/tarlieva-pattern.webp" alt="Pattern Tarlieva" width={1828} height={976} {...lazyImg} /></div>
                <div className="pj-tile pj-tile--icon"><span className="pj-label">Logogram</span><img src="/images/tarlieva-logogram.webp" alt="Logogram květiny" width={1080} height={1080} {...lazyImg} /></div>
              </div>
            </div>
          </section>

          {/* 04 TISKOVINY */}
          <section className="pj-sec">
            <div className="pj-sec-head"><span className="pj-label"><b>04</b></span><span className="pj-label">Tiskoviny</span></div>
            <div>
              <h3 className="pj-h2">Každá objednávka přijde jako malý dárek.</h3>
              <p className="pj-text">Vizitky, visačky s velikostí a děkovné kartičky do balíčku. Připravené rovnou pro tiskárnu.</p>
              <div className="pj-media pj-gallery">
                <figure className="pj-shot"><img src="/images/tarlieva-visacky.webp" alt="Visačky Tarlieva na košili" width={1536} height={1024} {...lazyImg} /><figcaption>Visačky</figcaption></figure>
                <figure className="pj-shot"><img src="/images/tarlieva-karticka-krabicka.webp" alt="Děkovná kartička v krabičce" width={1536} height={1024} {...lazyImg} /><figcaption>Děkovná kartička</figcaption></figure>
              </div>
              <div className="pj-gallery pj-gallery--3">
                <figure className="pj-shot pj-shot--flat"><img src="/images/tarlieva-vizitka-flat.webp" alt="Vizitka" width={1063} height={591} {...lazyImg} /><figcaption>Vizitka 90 × 50 mm</figcaption></figure>
                <figure className="pj-shot pj-shot--flat"><img src="/images/tarlieva-visacka-flat.webp" alt="Visačka" width={650} height={1004} {...lazyImg} /><figcaption>Visačka 63 × 98 mm</figcaption></figure>
                <figure className="pj-shot pj-shot--flat"><img src="/images/tarlieva-karticka-flat.webp" alt="Děkovná kartička" width={1240} height={1748} {...lazyImg} /><figcaption>Kartička A6</figcaption></figure>
              </div>
            </div>
          </section>

          {/* 05 SOCIÁLNÍ SÍTĚ */}
          <section className="pj-sec">
            <div className="pj-sec-head"><span className="pj-label"><b>05</b></span><span className="pj-label">Sociální sítě</span></div>
            <div>
              <h3 className="pj-h2">Od prvního doteku až po hotový kousek.</h3>
              <p className="pj-text">Šablony pro feed, carousely a stories v Canvě. Klientka mění jen fotky a texty, barvy, písma i prvky zůstávají.</p>
              <div className="pj-media pj-gallery pj-gallery--4 pj-gallery--social">
                <figure className="pj-shot"><img src="/images/tarlieva-ig-1.webp" alt="Carousel 1/4" width={1024} height={1280} {...lazyImg} /></figure>
                <figure className="pj-shot"><img src="/images/tarlieva-ig-2.webp" alt="Carousel 2/4" width={1024} height={1280} {...lazyImg} /></figure>
                <figure className="pj-shot"><img src="/images/tarlieva-ig-3.webp" alt="Carousel 3/4" width={1024} height={1280} {...lazyImg} /></figure>
                <figure className="pj-shot"><img src="/images/tarlieva-ig-4.webp" alt="Carousel 4/4" width={1024} height={1280} {...lazyImg} /></figure>
              </div>
            </div>
          </section>

          {/* KONEC */}
          <footer className="pj-end">
            <span className="pj-label">Tarlieva</span>
            <div>
              <p className="pj-claim">Ušito z&nbsp;čiré radosti.</p>
            </div>
          </footer>

        </div>
      </div>
    </div>
  );
}

export function TrdlitoPanel() {
  return (
    <div className="pj is-open" id="trdlito-overlay" style={{ "--pj-accent": "#C9432E" } as CSSProperties} role="dialog" aria-modal="true" aria-label="Trdlíto">
      <a className="pj-close" href="#projekty" data-project-close="" aria-label="Zavřít projekt">×</a>
      <div className="pj-sheet">
        <div className="pj-wrap">

          <div className="pj-top">
            <span className="pj-label">Projekty / Trdlíto</span>
            <span className="pj-label">Trdelník a káva</span>
          </div>

          {/* HERO */}
          <header className="pj-hero">
            <div>
              <div className="pj-eyebrow pj-label">Brand identity · Packaging · 2026</div>
              <h2 className="pj-title">Trdlíto</h2>
              <p className="pj-lead">Identita pro síť stánků s&nbsp;trdelníky a výběrovou kávou v&nbsp;nákupních centrech. Od loga přes kelímky a sáčky až po oblečení obsluhy.</p>
              <dl className="pj-facts">
                <div><dt>Klient</dt><dd>Trdlíto</dd></div>
                <div><dt>Obor</dt><dd>Gastro, trdelník a káva</dd></div>
                <div><dt>Rok</dt><dd>2026</dd></div>
                <div><dt>Rozsah</dt><dd>Logo, obaly, merch, provozovna</dd></div>
              </dl>
            </div>
            <figure className="pj-cover">
              <img src="/images/trdlito-cover.webp" alt="Kelímky a sáček Trdlíto" width={1400} height={1050} {...lazyImg} />
            </figure>
          </header>

          {/* 01 ZADÁNÍ */}
          <section className="pj-sec">
            <div className="pj-sec-head"><span className="pj-label"><b>01</b></span><span className="pj-label">Zadání</span></div>
            <div>
              <h3 className="pj-h2">Trdelník bez turistické nálepky. Čerstvý, poctivý a&nbsp;s&nbsp;dobrou kávou.</h3>
              <p className="pj-text">Trdlíto peče trdelníky z&nbsp;osmi druhů těsta, s&nbsp;výmazem a posypem podle chuti, a k&nbsp;tomu nabízí výběrovou kávu. Potřebovalo značku, která obstojí v&nbsp;rušném nákupním centru a dá se snadno přenést na další pobočky.</p>
            </div>
          </section>

          {/* 02 LOGO */}
          <section className="pj-sec">
            <div className="pj-sec-head"><span className="pj-label"><b>02</b></span><span className="pj-label">Logo</span></div>
            <div>
              <h3 className="pj-h2">Ručně psaný nápis, který končí stočeným trdelníkem.</h3>
              <p className="pj-text">Spirála z&nbsp;konce loga funguje i&nbsp;samostatně jako symbol na kelímcích, razítku věrnostní kartičky nebo jako vzor na obalech.</p>
              <div className="pj-media">
                <div className="pj-logos">
                  <div className="pj-tile"><span className="pj-label">Symbol</span><img src="/images/trdlito-symbol.svg" alt="Symbol Trdlíto" width={305} height={304} {...lazyImg} /></div>
                  <div className="pj-tile pj-tile--wide"><span className="pj-label">Logo</span><img src="/images/trdlito-logo.svg" alt="Logo Trdlíto" style={{ maxHeight: "80px" }} width={255} height={83} {...lazyImg} /></div>
                </div>
                <div className="pj-variants pj-variants--wide">
                  <img src="/images/trdlito-varianta-1.webp" alt="Logo, hnědá na krémové" width={800} height={326} {...lazyImg} />
                  <img src="/images/trdlito-varianta-2.webp" alt="Logo, krémová na červené" width={802} height={326} {...lazyImg} />
                  <img src="/images/trdlito-varianta-3.webp" alt="Logo, krémová na hnědé" width={800} height={327} {...lazyImg} />
                  <img src="/images/trdlito-varianta-4.webp" alt="Logo, červená na krémové" width={802} height={327} {...lazyImg} />
                  <img src="/images/trdlito-varianta-5.webp" alt="Logo, hnědá na krémové" width={800} height={326} {...lazyImg} />
                  <img src="/images/trdlito-varianta-6.webp" alt="Logo s obrysem na červené" width={802} height={326} {...lazyImg} />
                  <img src="/images/trdlito-varianta-7.webp" alt="Logo, karamelová na krémové" width={800} height={326} {...lazyImg} />
                  <img src="/images/trdlito-varianta-8.webp" alt="Logo, obrysová verze" width={802} height={326} {...lazyImg} />
                </div>
              </div>
              <div className="pj-media pj-ui">
                <img src="/images/trdlito-pobocky.webp" alt="Systém poboček: logo s&nbsp;názvem provozovny" width={2380} height={812} {...lazyImg} />
              </div>
              <p className="pj-text">Systém poboček připravuje značku na franšízu. Každá nová provozovna dostane vlastní variantu loga s&nbsp;názvem místa, aniž by se měnila identita.</p>
            </div>
          </section>

          {/* 03 BARVY & PÍSMO */}
          <section className="pj-sec">
            <div className="pj-sec-head"><span className="pj-label"><b>03</b></span><span className="pj-label">Barvy &amp; písmo</span></div>
            <div>
              <h3 className="pj-h2">Barvy pečeného těsta, karamelu a&nbsp;smetany.</h3>
              <div className="pj-media">
                <div className="pj-colors">
                  <div className="pj-color"><i style={{ background: "#5C2E0F" }}></i><b>Čokoláda</b><span>#5C2E0F<br />40 76 95 54</span></div>
                  <div className="pj-color"><i style={{ background: "#C97B3C" }}></i><b>Karamel</b><span>#C97B3C<br />18 58 87 3</span></div>
                  <div className="pj-color"><i style={{ background: "#C9432E" }}></i><b>Paprika</b><span>#C9432E<br />15 88 94 4</span></div>
                  <div className="pj-color"><i style={{ background: "#F0E1C6" }}></i><b>Těsto</b><span>#F0E1C6<br />5 9 23 0</span></div>
                  <div className="pj-color"><i style={{ background: "#F7EFE0" }}></i><b>Smetana</b><span>#F7EFE0<br />2 4 11 0</span></div>
                </div>
                <div className="pj-gradients">
                  <div className="pj-gradient"><i style={{ background: "linear-gradient(90deg,#5C2E0F,#C97B3C,#F0E1C6)" }}></i><span>#5C2E0F → #C97B3C → #F0E1C6</span></div>
                  <div className="pj-gradient"><i style={{ background: "linear-gradient(90deg,#C9432E,#C97B3C,#F0E1C6)" }}></i><span>#C9432E → #C97B3C → #F0E1C6</span></div>
                </div>
              </div>
              <div className="pj-media pj-types">
                <div className="pj-type">
                  <div className="pj-type-aa" style={{ fontWeight: "700" }}>Aa</div>
                  <div><div className="pj-type-role">Písmo</div><div className="pj-type-name">Neue Haas Grotesk Display Pro</div><div className="pj-type-chars">Bold a Bold Italic pro nadpisy a ceny, Text Pro pro drobný text. Aa Áá Bb Cc Čč Dd Ďď 0123456789</div></div>
                </div>
              </div>
            </div>
          </section>

          {/* 04 OBALY & PROVOZOVNA */}
          <section className="pj-sec">
            <div className="pj-sec-head"><span className="pj-label"><b>04</b></span><span className="pj-label">Obaly &amp; provozovna</span></div>
            <div>
              <h3 className="pj-h2">Spirála z&nbsp;loga se točí přes kelímky, sáčky, zástěry i&nbsp;tašky.</h3>
              <p className="pj-text">Kelímky ve čtyřech velikostech, papírové sáčky, oblečení obsluhy, plátěná taška a vývěsní štít.</p>
              <div className="pj-media pj-gallery pj-gallery--3">
                <figure className="pj-shot"><img src="/images/trdlito-zastery.webp" alt="Zástěry a kšiltovky obsluhy" width={1672} height={941} {...lazyImg} /><figcaption>Zástěry obsluhy</figcaption></figure>
                <figure className="pj-shot"><img src="/images/trdlito-foto-b.webp" alt="Plátěná taška se vzorem loga" width={1536} height={1024} {...lazyImg} /><figcaption>Plátěná taška</figcaption></figure>
                <figure className="pj-shot"><img src="/images/trdlito-vyvesni-stit.webp" alt="Vývěsní štít Trdlíto" width={1536} height={1024} {...lazyImg} /><figcaption>Vývěsní štít</figcaption></figure>
              </div>
            </div>
          </section>

          {/* KONEC */}
          <footer className="pj-end">
            <span className="pj-label">Trdlíto</span>
            <div>
              <p className="pj-claim">Trdelník s&nbsp;příběhem.</p>
            </div>
          </footer>

        </div>
      </div>
    </div>
  );
}

export function VystavenoPanel() {
  return (
    <div className="pj is-open" id="vystaveno-overlay" style={{ "--pj-accent": "#FF2E9A" } as CSSProperties} role="dialog" aria-modal="true" aria-label="Vystaveno">
      <a className="pj-close" href="#projekty" data-project-close="" aria-label="Zavřít projekt">×</a>
      <div className="pj-sheet">
        <div className="pj-wrap">

          <div className="pj-top">
            <span className="pj-label">Projekty / Vystaveno</span>
            <a className="pj-label" href="https://vystaveno.cz" target="_blank" rel="noopener">vystaveno.cz ↗</a>
          </div>

          {/* HERO */}
          <header className="pj-hero">
            <div>
              <div className="pj-eyebrow pj-label">Brand identity · UX vizuál · 2026</div>
              <h2 className="pj-title">Vystaveno</h2>
              <p className="pj-lead">Identita a návrh UX vizuálu pro český podnikový systém. Pokladna, restaurace, sklad, rezervace, docházka i&nbsp;fakturace v&nbsp;jedné aplikaci.</p>
              <dl className="pj-facts">
                <div><dt>Klient</dt><dd>vystaveno.cz</dd></div>
                <div><dt>Obor</dt><dd>Software pro firmy</dd></div>
                <div><dt>Rok</dt><dd>2026</dd></div>
                <div><dt>Rozsah</dt><dd>Logo, ikona aplikace, návrh UX vizuálu</dd></div>
              </dl>
            </div>
            <figure className="pj-cover pj-cover--brand" style={{ background: "radial-gradient(circle at 78% 82%,rgba(255,145,48,.85),transparent 42%),radial-gradient(circle at 18% 12%,rgba(124,31,222,.75),transparent 46%),#170A28" }}>
              <img src="/images/vystaveno-logo-negativ.webp" alt="Logo vystaveno.cz" width={1920} height={1343} {...lazyImg} />
            </figure>
          </header>

          {/* 01 ZADÁNÍ */}
          <section className="pj-sec">
            <div className="pj-sec-head"><span className="pj-label"><b>01</b></span><span className="pj-label">Zadání</span></div>
            <div>
              <h3 className="pj-h2">Jeden systém místo pěti aplikací. Značka musela být stejně jednoduchá jako produkt.</h3>
              <p className="pj-text">Vystaveno nahrazuje papíry, Excely a přepisování mezi programy. Navrhli jsme logo, ikonu aplikace, barevný systém a vizuál webu: jak mají vypadat nadpisy, tlačítka, karty a další prvky rozhraní.</p>
            </div>
          </section>

          {/* 02 LOGO */}
          <section className="pj-sec">
            <div className="pj-sec-head"><span className="pj-label"><b>02</b></span><span className="pj-label">Logo</span></div>
            <div>
              <h3 className="pj-h2">Symbol V ze tří dílů. Funguje jako logo i&nbsp;jako ikona aplikace.</h3>
              <div className="pj-media">
                <div className="pj-logos">
                  <div className="pj-tile"><span className="pj-label">Symbol</span><img src="/images/vystaveno-symbol.svg" alt="Symbol Vystaveno" width={1257} height={966} {...lazyImg} /></div>
                  <div className="pj-tile pj-tile--wide"><span className="pj-label">Logo</span><img src="/images/vystaveno-logo-vodorovne.svg" alt="Logo vystaveno.cz vodorovně" width={2349} height={439} {...lazyImg} /></div>
                </div>
                <div className="pj-variants pj-variants--square">
                  <img src="/images/vystaveno-ikona-1.webp" alt="Ikona aplikace, gradient symbol" width={828} height={828} {...lazyImg} />
                  <img src="/images/vystaveno-ikona-2.webp" alt="Ikona aplikace na auře" width={828} height={828} {...lazyImg} />
                  <img src="/images/vystaveno-ikona-3.webp" alt="Ikona aplikace, magenta" width={828} height={828} {...lazyImg} />
                  <img src="/images/vystaveno-ikona-4.webp" alt="Ikona aplikace, tmavý symbol na auře" width={828} height={828} {...lazyImg} />
                </div>
              </div>
            </div>
          </section>

          {/* 03 BARVY & PÍSMO */}
          <section className="pj-sec">
            <div className="pj-sec-head"><span className="pj-label"><b>03</b></span><span className="pj-label">Barvy &amp; písmo</span></div>
            <div>
              <h3 className="pj-h2">Tmavá fialová jako základ, magenta pro akci a aura jako podpis značky.</h3>
              <div className="pj-media">
                <div className="pj-colors" style={{ "--pj-colors": "6" } as CSSProperties}>
                  <div className="pj-color"><i style={{ background: "#0A0411" }}></i><b>Ink</b><span>#0A0411</span></div>
                  <div className="pj-color"><i style={{ background: "#170A28" }}></i><b>Plum</b><span>#170A28</span></div>
                  <div className="pj-color"><i style={{ background: "#FF2E9A" }}></i><b>Magenta</b><span>#FF2E9A</span></div>
                  <div className="pj-color"><i style={{ background: "#3ED598" }}></i><b>Hotovo</b><span>#3ED598</span></div>
                  <div className="pj-color"><i style={{ background: "#C9B6E0" }}></i><b>Lilac</b><span>#C9B6E0</span></div>
                  <div className="pj-color"><i style={{ background: "#F4EEF7" }}></i><b>Paper</b><span>#F4EEF7</span></div>
                </div>
                <div className="pj-gradients" style={{ gridTemplateColumns: "1fr" }}>
                  <div className="pj-gradient"><i style={{ background: "linear-gradient(90deg,#FF9130,#FF556A,#D629AF,#7C1FDE)" }}></i><span>Žhavá aura · #FF9130 → #FF556A → #D629AF → #7C1FDE</span></div>
                </div>
              </div>
              <div className="pj-media pj-types">
                <div className="pj-type">
                  <div className="pj-type-aa" style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: "800" }}>Aa</div>
                  <div><div className="pj-type-role">Hlavní písmo</div><div className="pj-type-name" style={{ fontFamily: "'Cabinet Grotesk',sans-serif" }}>Cabinet Grotesk</div><div className="pj-type-chars" style={{ fontFamily: "'Cabinet Grotesk',sans-serif" }}>Tučný display s gradientním zvýrazněním. Aa Áá Bb Cc Čč Dd Ďď Ee Éé Ěě 0123456789</div></div>
                </div>
                <div className="pj-type">
                  <div className="pj-type-aa" style={{ fontFamily: "Menlo,ui-monospace,monospace" }}>Aa</div>
                  <div><div className="pj-type-role">Doplňkové písmo</div><div className="pj-type-name" style={{ fontFamily: "Menlo,ui-monospace,monospace" }}>Menlo</div><div className="pj-type-chars" style={{ fontFamily: "Menlo,ui-monospace,monospace" }}>PDF · ISDOC · XML · QR PLATBA</div></div>
                </div>
              </div>
            </div>
          </section>

          {/* 04 UX SYSTÉM */}
          <section className="pj-sec">
            <div className="pj-sec-head"><span className="pj-label"><b>04</b></span><span className="pj-label">UX vizuál</span></div>
            <div>
              <h3 className="pj-h2">Návrh vizuálu webu, prvek po prvku.</h3>
              <p className="pj-text">Nadpisy s&nbsp;gradientním zvýrazněním, tlačítka, karty modulů a cílových skupin i&nbsp;roadmapa se stavovými odznaky. Jednotný vizuál pro celý web.</p>
              <div className="pj-media pj-ui">
                <img src="/images/vystaveno-ux-headline.webp" alt="Hero nadpis s gradientním zvýrazněním" width={2920} height={290} {...lazyImg} />
                <img src="/images/vystaveno-ux-tlacitka.webp" alt="Tlačítka" style={{ width: "min(100%,560px)" }} width={1460} height={160} {...lazyImg} />
                <img src="/images/vystaveno-ux-moduly.webp" alt="Karty modulů" width={2920} height={460} {...lazyImg} />
                <img src="/images/vystaveno-ux-cilove-skupiny.webp" alt="Karty cílových skupin" width={2920} height={520} {...lazyImg} />
                <img src="/images/vystaveno-ux-roadmapa.webp" alt="Roadmapa se stavovými odznaky" width={2920} height={488} {...lazyImg} />
              </div>
            </div>
          </section>

          {/* KONEC */}
          <footer className="pj-end">
            <span className="pj-label">Vystaveno</span>
            <div>
              <p className="pj-claim">Jeden systém. Všechny moduly.</p>
            </div>
          </footer>

        </div>
      </div>
    </div>
  );
}

export function MontashPanel() {
  return (
    <div className="pj is-open" id="montash-overlay" style={{ "--pj-accent": "#01A5A9" } as CSSProperties} role="dialog" aria-modal="true" aria-label="Montash">
      <a className="pj-close" href="#projekty" data-project-close="" aria-label="Zavřít projekt">×</a>
      <div className="pj-sheet">
        <div className="pj-wrap">

          <div className="pj-top">
            <span className="pj-label">Projekty / Montash</span>
            <a className="pj-label" href="https://www.montash.cz" target="_blank" rel="noopener">montash.cz ↗</a>
          </div>

          {/* HERO */}
          <header className="pj-hero">
            <div>
              <div className="pj-eyebrow pj-label">Brand identity · 2026</div>
              <h2 className="pj-title">Montash</h2>
              <p className="pj-lead">Vizuální identita pro brněnskou montážní firmu. Značka, která působí stejně pevně jako konstrukce, které staví.</p>
              <dl className="pj-facts">
                <div><dt>Klient</dt><dd>Montash, Brno</dd></div>
                <div><dt>Obor</dt><dd>Ocelové konstrukce</dd></div>
                <div><dt>Rok</dt><dd>2026</dd></div>
                <div><dt>Rozsah</dt><dd>Logo, brand manuál, aplikace</dd></div>
              </dl>
            </div>
            <figure className="pj-cover">
              <img src="/images/montash-dodavka.webp" alt="Dodávka Montash s polepem" width={1448} height={1086} {...lazyImg} />
            </figure>
          </header>

          {/* 01 ZADÁNÍ */}
          <section className="pj-sec">
            <div className="pj-sec-head"><span className="pj-label"><b>01</b></span><span className="pj-label">Zadání</span></div>
            <div>
              <h3 className="pj-h2">Montážní firma potřebovala značku, která obstojí na stavbě, na autě i v nabídce pro investora.</h3>
              <p className="pj-text">Montash montuje ocelové a hliníkové konstrukce, opláštění hal, fotovoltaiku a autovýtahy. Postavili jsme kompletní identitu: logo, barvy, typografii a brand manuál, a rovnou ji vyzkoušeli v terénu.</p>
            </div>
          </section>

          {/* 02 LOGO */}
          <section className="pj-sec">
            <div className="pj-sec-head"><span className="pj-label"><b>02</b></span><span className="pj-label">Logo</span></div>
            <div>
              <h3 className="pj-h2">M složené z ocelových profilů spojených nýty.</h3>
              <p className="pj-text">Symbol vychází přímo z řemesla. Funguje samostatně i s nápisem a ve všech barevných variantách.</p>
              <div className="pj-media">
                <div className="pj-logos">
                  <div className="pj-tile"><span className="pj-label">Symbol</span><img src="/images/montash-symbol.svg" alt="Montash symbol" width={800} height={432} {...lazyImg} /></div>
                  <div className="pj-tile pj-tile--wide" style={{ background: "#C9CFD8" }}><span className="pj-label">Logo</span><img src="/images/montash-vodorovne.webp" alt="Montash vodorovné logo" width={1997} height={431} {...lazyImg} /></div>
                </div>
                <div className="pj-variants">
                  <img src="/images/montash-varianta-1.webp" alt="Varianta na světle šedé" width={700} height={387} {...lazyImg} />
                  <img src="/images/montash-varianta-3.webp" alt="Plochá varianta na světle šedé" width={700} height={387} {...lazyImg} />
                  <img src="/images/montash-varianta-2.webp" alt="Varianta na tyrkysové" width={702} height={387} {...lazyImg} />
                  <img src="/images/montash-varianta-5.webp" alt="Varianta na tmavě modré" width={700} height={388} {...lazyImg} />
                  <img src="/images/montash-varianta-4.webp" alt="Negativ na černé" width={702} height={387} {...lazyImg} />
                  <img src="/images/montash-varianta-6.webp" alt="Varianta na bílé" width={702} height={388} {...lazyImg} />
                </div>
              </div>
            </div>
          </section>

          {/* 03 BARVY & PÍSMO */}
          <section className="pj-sec">
            <div className="pj-sec-head"><span className="pj-label"><b>03</b></span><span className="pj-label">Barvy &amp; písmo</span></div>
            <div>
              <h3 className="pj-h2">Tmavá ocel jako základ, tyrkysová jako signál.</h3>
              <div className="pj-media">
                <div className="pj-colors">
                  <div className="pj-color"><i style={{ background: "#182129" }}></i><b>Deep Navy</b><span>#182129<br />89 72 55 72</span></div>
                  <div className="pj-color"><i style={{ background: "#01A5A9" }}></i><b>Steel Teal</b><span>#01A5A9<br />77 10 37 0</span></div>
                  <div className="pj-color"><i style={{ background: "#404F61" }}></i><b>Steel Blue</b><span>#404F61<br />76 58 41 33</span></div>
                  <div className="pj-color"><i style={{ background: "#C8CFD8" }}></i><b>Light Steel</b><span>#C8CFD8<br />26 15 12 0</span></div>
                  <div className="pj-color"><i style={{ background: "#F6F9FC" }}></i><b>Off White</b><span>#F6F9FC<br />4 1 1 0</span></div>
                </div>
                <div className="pj-gradients" aria-label="Přechody">
                  <div className="pj-gradient"><i style={{ background: "linear-gradient(90deg,#182129,#404F61)" }}></i><span>#182129 → #404F61</span></div>
                  <div className="pj-gradient"><i style={{ background: "linear-gradient(90deg,#01A5A9,#182129)" }}></i><span>#01A5A9 → #182129</span></div>
                  <div className="pj-gradient"><i style={{ background: "linear-gradient(90deg,#01A5A9,#C8CFD8)" }}></i><span>#01A5A9 → #C8CFD8</span></div>
                  <div className="pj-gradient"><i style={{ background: "linear-gradient(90deg,#182129,#C8CFD8)" }}></i><span>#182129 → #C8CFD8</span></div>
                </div>
              </div>
              <div className="pj-media">
                <div className="pj-type">
                  <div className="pj-type-aa" style={{ fontFamily: "'Cabinet Grotesk',sans-serif", fontWeight: "800" }}>Aa</div>
                  <div>
                    <div className="pj-type-name" style={{ fontFamily: "'Cabinet Grotesk',sans-serif" }}>Cabinet Grotesk</div>
                    <div className="pj-type-chars" style={{ fontFamily: "'Cabinet Grotesk',sans-serif" }}>Aa Áá Bb Cc Čč Dd Ďď Ee Éé Ěě Ff Gg Hh Ii Jj Kk Ll Mm Nn Ňň Oo Pp Rr Řř Ss Šš Tt Ťť Uu Ůů Vv Yy Zz Žž 0123456789</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 04 APLIKACE */}
          <section className="pj-sec">
            <div className="pj-sec-head"><span className="pj-label"><b>04</b></span><span className="pj-label">Aplikace</span></div>
            <div>
              <h3 className="pj-h2">Identita musí fungovat tam, kde se reálně pracuje.</h3>
              <div className="pj-media pj-gallery">
                <figure className="pj-shot"><img src="/images/montash-softshell.webp" alt="Pracovní softshell Montash" width={1448} height={1086} {...lazyImg} /><figcaption>Pracovní oblečení</figcaption></figure>
                <figure className="pj-shot"><img src="/images/montash-helma.webp" alt="Montážník v helmě Montash" style={{ objectPosition: "center 25%" }} width={1122} height={1402} {...lazyImg} /><figcaption>Helma a bunda</figcaption></figure>
                <figure className="pj-shot"><img src="/images/montash-banner.webp" alt="Stavební banner Montash" width={1448} height={1086} {...lazyImg} /><figcaption>Banner na stavbu</figcaption></figure>
                <figure className="pj-shot"><img src="/images/montash-desky.webp" alt="Firemní desky Montash" width={1448} height={1086} {...lazyImg} /><figcaption>Firemní desky</figcaption></figure>
              </div>
            </div>
          </section>

          {/* KONEC */}
          <footer className="pj-end">
            <span className="pj-label">Montash</span>
            <div>
              <p className="pj-claim">Pevné konstrukce s&nbsp;jistotou.</p>
            </div>
          </footer>

        </div>
      </div>
    </div>
  );
}
