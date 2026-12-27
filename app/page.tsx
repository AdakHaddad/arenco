import Image from "next/image";
import BrandMark from "./brand-mark";
import Illustration from "./illustration";
import OrderPicker from "./order-picker";
import { formatPrice, orderUrl, PICKUP_LOCATION, PRICE, SITE_URL } from "@/lib/config";

const uses = [
  { name: "Kopi susu", description: "Untuk pemanis kopi favoritmu.", icon: "coffee" },
  { name: "Es cendol", description: "Siramkan ke semangkuk cendol.", icon: "cendol" },
  { name: "Pancake", description: "Tuang di atas pancake hangat.", icon: "pancake" },
  { name: "Masakan", description: "Tambahkan ke bumbu masakan.", icon: "cooking" },
] as const;

const pickup = PICKUP_LOCATION ?? "Lokasi dan kota belum diisi.";
const faq = [
  ["Apa itu Arenco?", "Arenco adalah gula aren cair homemade dalam botol."],
  ["Berapa ukuran botolnya?", "Satu botol Arenco berisi 500 ml."],
  ["Berapa harganya?", PRICE === null ? "Harga per botol belum diisi." : `Harga satu botol Arenco 500 ml adalah ${formatPrice(PRICE)}.`],
  ["Bagaimana cara menyimpannya?", "Simpan di kulkas, terutama setelah botol dibuka."],
  ["Bagaimana cara pesan?", "Pilih jumlah botol di bagian pesan, lalu hubungi Arenco lewat WhatsApp."],
  ["Di mana bisa ambil pesanan?", PICKUP_LOCATION ? `Pesanan Arenco bisa diambil di ${PICKUP_LOCATION}.` : "Lokasi pengambilan Arenco belum diisi. Tanyakan lewat WhatsApp."],
];

export default function Home() {
  const product = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Arenco Gula Aren Cair Homemade 500 ml",
    brand: { "@type": "Brand", name: "Arenco" },
    description: "Gula aren cair homemade Arenco dalam botol 500 ml.",
    ...(SITE_URL ? { image: new URL("/og.png", SITE_URL).toString(), url: SITE_URL } : {}),
    ...(PRICE !== null ? { offers: { "@type": "Offer", priceCurrency: "IDR", price: PRICE } } : {}),
  };

  return (
    <>
      <header className="site-header">
        <div className="header-inner wrap">
          <a className="brand" href="#awal" aria-label="Arenco, kembali ke atas"><BrandMark /><span>arenco</span></a>
          <nav aria-label="Navigasi utama">
            <a href="#kegunaan">Kegunaan</a>
            <a href="#penyimpanan">Cara simpan</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a className="header-order" href="#pesan">Pesan <span aria-hidden="true">↗</span></a>
        </div>
      </header>

      <main id="awal">
        <section className="hero wrap" aria-labelledby="hero-title">
          <div className="hero-intro">
            <p className="eyebrow"><span className="eyebrow-line" /> GULA AREN · 500 ML</p>
            <h1 id="hero-title">Gula aren cair <span>homemade.</span></h1>
            <p className="hero-description">Kenalan dengan Arenco, gula aren cair dalam botol 500 ml untuk minuman, camilan, dan masakan sehari-hari.</p>
          </div>
          <div className="hero-visual">
            <div className="visual-top"><span>AREN CAIR</span><span>500 ML</span></div>
            <Image src="/bottle-illustration.svg" alt="Ilustrasi sementara botol gula aren cair Arenco" width={600} height={520} priority className="bottle-image" />
            <p className="visual-caption">Ilustrasi botol · foto produk menyusul</p>
          </div>
          <div className="hero-buy">
            <div className="hero-price"><strong>{PRICE === null ? "Harga belum diisi" : formatPrice(PRICE)}</strong><span> / botol</span></div>
            <a className="button button-green" href={orderUrl(1)} target="_blank" rel="noopener noreferrer">
              <Illustration name="whatsapp" /> Pesan via WhatsApp <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section id="kegunaan" className="uses-section">
          <div className="wrap">
            <div className="section-heading">
              <p className="eyebrow"><span className="eyebrow-line" /> KEGUNAAN</p>
              <h2>Enak dipakai untuk apa saja?</h2>
              <p>Tambahkan gula aren cair Arenco ke menu sehari-hari.</p>
            </div>
            <div className="uses-grid">
              {uses.map((item) => (
                <article className="use-card" key={item.name}>
                  <div className="use-icon"><Illustration name={item.icon} /></div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="care-section wrap" aria-label="Tester dan penyimpanan">
          <article className="care-card tester">
            <div className="care-icon"><Illustration name="spoon" /></div>
            <div><p className="small-label">COBA DULU</p><h2>Tester gratis</h2>
              <p>Ingin coba sebelum beli? Cicipi satu sendok saat bertemu di lokasi pickup atau saat COD.</p></div>
          </article>
          <article id="penyimpanan" className="care-card storage">
            <div className="care-icon"><Illustration name="fridge" /></div>
            <div><p className="small-label">CARA SIMPAN</p><h2>Simpan di kulkas</h2>
              <p>Simpan gula aren cair Arenco di kulkas, terutama setelah botol dibuka.</p></div>
          </article>
        </section>

        <section id="faq" className="faq-section">
          <div className="wrap">
            <div className="section-heading">
              <p className="eyebrow"><span className="eyebrow-line" /> FAQ</p>
              <h2>Pertanyaan yang sering ditanya</h2>
            </div>
            <div className="faq-grid">
              {faq.map(([question, answer]) => (
                <article className="faq-item" key={question}><h3>{question}</h3><p>{answer}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section id="pesan" className="order-section wrap">
          <div className="order-intro">
            <p className="eyebrow"><span className="eyebrow-line" /> PESAN AR مENCO</p>
            <h2>Pesan gula aren cair</h2>
            <p>Pilih jumlah botol 500 ml, lalu lanjutkan pesanan lewat WhatsApp.</p>
          </div>
          <div className="order-card">
            <h3>Ringkasan pesanan</h3>
            <p className="order-product">Arenco · 500 ml</p>
            <OrderPicker />
            <p className="pickup"><strong>Lokasi pickup</strong><br />{pickup}</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <a className="brand" href="#awal"><BrandMark /><span>arenco</span></a>
          <p>{SITE_URL ? "Gula aren cair homemade" : "Alamat situs belum diisi."}</p>
        </div>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product).replace(/</g, "\\u003c") }} />
    </>
  );
}
