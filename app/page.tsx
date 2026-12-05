import Image from "next/image";
import { CartProvider } from "@/components/CartProvider";
import Header from "@/components/Header";
import BoxBuilder from "@/components/BoxBuilder";
import CartDrawer from "@/components/CartDrawer";
import Feed from "@/components/Feed";
import QtyControl from "@/components/QtyControl";
import { Icon, IconSprite } from "@/components/Icons";
import { BOX_SIZES, BROWNIE, CUPCAKE_PRICE, EXTRAS, FLAVOURS, INSTAGRAM, SITE_URL, fmt } from "@/lib/data";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: "Bakes with Benefits",
  description: "Filled cupcakes baked in Colombo, Sri Lanka. Order singles or build your own box of 4, 6 or 12.",
  url: SITE_URL,
  image: `${SITE_URL}/og.jpg`,
  servesCuisine: "Desserts",
  priceRange: "$$",
  address: { "@type": "PostalAddress", addressLocality: "Colombo", addressCountry: "LK" },
  sameAs: [INSTAGRAM],
  hasMenu: {
    "@type": "Menu",
    hasMenuSection: {
      "@type": "MenuSection",
      name: "Filled cupcakes",
      hasMenuItem: FLAVOURS.map((f) => ({
        "@type": "MenuItem",
        name: `${f.name} cupcake`,
        description: f.d,
        offers: { "@type": "Offer", price: CUPCAKE_PRICE, priceCurrency: "LKR" },
      })),
    },
  },
};

const tickerNames = [...FLAVOURS.map((f) => f.name), "Messed. Pressed. Dressed."];

export default function Home() {
  return (
    <CartProvider>
      <IconSprite />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />

      <main id="main">
        {/* HERO */}
        <section className="hero" id="top">
          <div className="wrap">
            <div>
              <h1>Filled cupcakes that flirt back.</h1>
              <p className="lede">
                Soft cupcakes with a secret in the middle: Nutella, Biscoff, raspberry curd, blueberry, passion fruit and more.
                Baked in Colombo, boxed to share, or not.
              </p>
              <div className="ctas">
                <a className="btn btn-p" href="#box">
                  Build your box
                </a>
                <a className="btn btn-o" href="#menu">
                  See the menu
                </a>
              </div>
              <ul className="facts">
                <li>
                  <Icon id="flower" />8 filled flavours
                </li>
                <li>
                  <Icon id="flower" />
                  Boxes of {BOX_SIZES.map((s) => s.n).join(", ").replace(/, (\d+)$/, " or $1")}
                </li>
                <li>
                  <Icon id="flower" />
                  Colombo, Sri Lanka
                </li>
              </ul>
            </div>
            <div className="stage">
              <div className="bloom" aria-hidden="true">
                <Icon id="flower" />
              </div>
              <div className="pic">
                <Image
                  src="/img/hero-cherry.webp"
                  alt="Vanilla cupcake with swirled cream frosting topped with two dark cherries"
                  fill
                  priority
                  sizes="(max-width:700px) 90vw, 500px"
                />
              </div>
              <div className="tag">
                <span className="script">Your ex was tough.</span>
                <small>We&apos;re soft.</small>
              </div>
              <div className="stamp">
                <span>
                  <b>New</b>Oreo &amp;
                  <br />
                  Biscoff
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* TICKER */}
        <div className="ticker" aria-hidden="true">
          <div className="track">
            {[0, 1].map((k) => (
              <ul key={k}>
                {tickerNames.map((n) => [
                  <li key={n}>{n}</li>,
                  <li key={n + "-f"}>
                    <Icon id="flower" />
                  </li>,
                ])}
              </ul>
            ))}
          </div>
        </div>

        {/* MENU */}
        <section className="menu" id="menu" aria-labelledby="menu-h">
          <div className="wrap">
            <div className="sec-head">
              <h2 id="menu-h">Pick your sweethearts wisely.</h2>
              <div>
                <p>Every cupcake hides a filling. Order them on their own, or mix any of them into a box below.</p>
                <p className="note">Sample prices shown until the final price list is confirmed.</p>
              </div>
            </div>
            <div className="grid">
              {FLAVOURS.map((f) => (
                <article className="card" key={f.id}>
                  <div className="ph">
                    <Image src={f.img} alt={f.alt} fill sizes="(max-width:560px) 40vw, (max-width:1040px) 45vw, 280px" />
                    {f.isNew && <span className="new">New</span>}
                  </div>
                  <h3>{f.name}</h3>
                  <p className="fill">{f.fill}</p>
                  <p className="d">{f.d}</p>
                  <div className="row">
                    <span className="price">{fmt(CUPCAKE_PRICE)}</span>
                    <QtyControl id={f.id} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <BoxBuilder />

        {/* COUNTER */}
        <section className="counter" id="counter" aria-labelledby="counter-h">
          <div className="wrap">
            <div className="sec-head">
              <h2 id="counter-h">Not just cupcakes.</h2>
              <p>
                Milkshakes to sip, brownies to indulge in, and cupcakes for those everyday cravings. Our little range keeps
                growing.
              </p>
            </div>
            <div className="duo">
              {EXTRAS.map((x) => (
                <article className="xc" key={x.id}>
                  <div className="xcard">
                    <div className="ph">
                      <Image src={x.img!} alt={x.alt!} fill sizes="(max-width:700px) 90vw, 300px" />
                    </div>
                    <div className="tx">
                      <h3>{x.name}</h3>
                      <p>{x.d}</p>
                      <div className="row">
                        <span className="price">{fmt(x.price)}</span>
                        <QtyControl id={x.id} />
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="strip">
              <div>
                <strong>{BROWNIE.name}</strong>
                <p>{BROWNIE.d}</p>
              </div>
              <div className="row">
                <span className="price">{fmt(BROWNIE.price)}</span>
                <QtyControl id={BROWNIE.id} />
              </div>
            </div>
          </div>
        </section>

        {/* GIFTING */}
        <section className="gift" aria-labelledby="gift-h">
          <div className="wrap">
            <div className="panel">
              <h2 id="gift-h">Sending love? Send it boxed.</h2>
              <p>
                Birthdays, apologies, &quot;just because&quot;. Pick a box of 4, 6 or 12, add a note at checkout, and we&apos;ll
                tell you when it&apos;s ready to hand over.
              </p>
              <a className="btn btn-p" href="#box">
                Build a gift box
              </a>
            </div>
          </div>
          <Image
            className="gift-img"
            src="/img/gift.webp"
            width={1456}
            height={824}
            sizes="100vw"
            alt="Two raspberry-pink gift boxes, one tied with a cream ribbon, with fresh raspberries and blueberries"
          />
        </section>

        {/* HOW */}
        <section className="how" id="how" aria-labelledby="how-h">
          <div className="wrap">
            <div className="sec-head">
              <h2 id="how-h">Ordering takes a minute.</h2>
              <p>No account, no app. Your order goes straight to our inbox and we take it from there.</p>
            </div>
            <ol className="steps">
              <li>
                <h3>Pick your treats</h3>
                <p>Add single cupcakes, a box you built, or something from the counter.</p>
              </li>
              <li>
                <h3>Tell us when</h3>
                <p>Choose pickup or delivery in Colombo, pick a date, and leave a note if it&apos;s a gift.</p>
              </li>
              <li>
                <h3>We confirm</h3>
                <p>Send the order to our DMs. We reply with your total, delivery fee and payment details.</p>
              </li>
            </ol>
          </div>
        </section>

        {/* PROOF + FEED */}
        <section className="proof" aria-labelledby="proof-h">
          <div className="wrap">
            <h2 id="proof-h">Overheard on Instagram.</h2>
            <div className="quotes">
              <figure>
                <blockquote>“Filled cupcakes are THE BEST.”</blockquote>
                <figcaption>@nathuli.a, after trying a few flavours</figcaption>
              </figure>
              <figure>
                <blockquote>“That blueberry cupcake had me swooning.”</blockquote>
                <figcaption>From a creator review on our feed</figcaption>
              </figure>
              <figure>
                <blockquote>“Top badu!”</blockquote>
                <figcaption>A millennial&apos;s verdict on the Tiramisu</figcaption>
              </figure>
            </div>
            <Feed />
            <p style={{ margin: "26px 0 0" }}>
              <a className="btn btn-ig" href={INSTAGRAM} target="_blank" rel="noopener">
                <Icon id="ig" />
                Follow on Instagram
              </a>
            </p>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="ft on-rasp">
        <div className="wrap">
          <div className="top">
            <div className="big">
              <Icon id="flower" />
              Messed.
              <br />
              Pressed.
              <br />
              Dressed.
            </div>
            <div>
              <h3>Find us</h3>
              <ul>
                <li>Colombo, Sri Lanka</li>
                <li>Orders by Instagram DM</li>
                <li>
                  <a href={INSTAGRAM} target="_blank" rel="noopener">
                    @bakeswithbenefits.lk
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3>Order</h3>
              <ul>
                <li>
                  <a href="#menu">Cupcake menu</a>
                </li>
                <li>
                  <a href="#box">Build a box</a>
                </li>
                <li>
                  <a href="#counter">Shakes &amp; more</a>
                </li>
                <li>
                  <a href="#how">How it works</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="bot">
            <span>© {new Date().getFullYear()} Bakes with Benefits</span>
            <span>Prices shown are samples until confirmed.</span>
          </div>
        </div>
      </footer>

      <CartDrawer />
    </CartProvider>
  );
}
