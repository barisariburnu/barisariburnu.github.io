import styles from "@/styles/KuvvetLegal.module.css";
import Link from "next/link";

const VyntraPage = () => (
  <article className={styles.container}>
    <div className={styles.eyebrow}>GEAR APPS · Android</div>
    <h1 className={styles.title}>Vyntra Player</h1>
    <p className={styles.updated}>Your playlists. Your player.</p>
    <section className={styles.section}>
      <h2>A player for sources you provide</h2>
      <p>
        Vyntra Player opens your M3U playlists and XMLTV programme guides on Android.
        Search your channels, keep favourites and return to recently opened items without
        creating a Vyntra account. Playlists and preferences are stored on your device.
      </p>
      <p>
        Vyntra does not provide, sell or recommend channels, subscriptions or playlists.
        You must have permission to access and, where supported, record your sources.
        Availability and playback depend on your provider, connection and device codecs.
      </p>
    </section>
    <section className={styles.section}>
      <h2>Privacy and support</h2>
      <p>
        Read the <Link href="/projects/vyntra-app/privacy/">Vyntra privacy policy</Link> for
        details about local storage, external source providers, Google Play and advertising.
      </p>
      <p>
        Contact <a href="mailto:support@barisariburnu.com.tr">support@barisariburnu.com.tr</a>.
        Please do not send passwords, private playlist URLs or purchase tokens.
      </p>
    </section>
    <section className={styles.section} lang="tr">
      <h2>Türkçe</h2>
      <p>
        Vyntra Player, sizin sağladığınız M3U listeleri ve XMLTV yayın rehberleri için
        geliştirilmiş bir Android oynatıcıdır. Kanal veya abonelik sağlamaz; uygulama hesabı
        gerektirmez. Kaynakları kullanma ve kaydetme hakkı size ait olmalıdır.
      </p>
    </section>
  </article>
);

export async function getStaticProps() {
  return { props: { title: "Vyntra Player" } };
}

export default VyntraPage;
