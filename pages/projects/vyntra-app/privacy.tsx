import styles from "@/styles/KuvvetLegal.module.css";
import Link from "next/link";

const VyntraPrivacyPage = () => (
  <article className={styles.container}>
    <div className={styles.eyebrow}>Vyntra Player · GEAR APPS</div>
    <h1 className={styles.title}>Privacy Policy</h1>
    <p className={styles.updated}>Effective: 7 September 2026 · Android package: com.gearapps.vyntra</p>

    <section className={styles.section}>
      <h2>About Vyntra</h2>
      <p>
        Vyntra Player is an Android media player published by GEAR APPS. It requires no
        Vyntra account and has no developer-operated playlist or viewing-history server.
        It does not supply channels or subscriptions. This policy describes the Android
        application, including its advertising and Google Play purchase integrations.
      </p>
    </section>
    <section className={styles.section}>
      <h2>Information stored on your device</h2>
      <p>
        Your imported playlists, source addresses and credentials, programme information,
        favourites, recently opened items, playback progress, settings and local channel
        changes are kept in app-private storage. Saved library data is encrypted using
        Android Keystore; parental PINs are stored as salted hashes. System backup of
        this app data is disabled. Recordings you request are stored locally. This is
        not a promise that every file you export or every third-party stream is encrypted.
      </p>
    </section>
    <section className={styles.section}>
      <h2>Connections to your content providers</h2>
      <p>
        Importing or refreshing a source, retrieving a guide or logo, and playing or
        recording a stream connects your device to the addresses supplied in your source.
        Those operators receive network information such as your IP address and the
        request, including credentials where your source requires them. They may use
        separate hosts for images, guides and media. Their privacy practices are outside
        our control. Choose trusted sources and secure HTTPS addresses where available.
        If you choose an external player, Android passes the selected media address and
        playback information needed for that action to that application.
      </p>
    </section>
    <section className={styles.section}>
      <h2>Advertising and privacy choices</h2>
      <p>
        The free mobile application integrates Google Mobile Ads and Google&apos;s User
        Messaging Platform. When the advertising configuration and applicable consent
        state permit requests, banners can appear in Library and Settings. Vyntra does
        not display ads during playback or channel changes. Advertising is disabled on
        Android TV and suppressed when the app recognises an ad-free entitlement.
      </p>
      <p>
        Google&apos;s advertising SDK may collect and share IP addresses (which can indicate
        approximate location), app and advertisement interactions, diagnostic information,
        and device or account identifiers, including the advertising ID and app set ID.
        Google uses this information for advertising, measurement and fraud prevention.
        Its SDK sends collected data using TLS. Vyntra does not deliberately attach your
        playlist credentials, channel list or local viewing history to ad requests.
      </p>
      <p>
        Where applicable, Google&apos;s privacy message offers advertising choices. You can
        revisit the in-app privacy options in Settings when required and manage the
        advertising ID in Android settings. Non-personalised or limited ads do not
        necessarily mean that no data is processed. Your sources do not require you to
        consent to personalised advertising.
      </p>
      <p>
        See <a href="https://policies.google.com/privacy">Google&apos;s privacy policy</a> and
        the <a href="https://developers.google.com/admob/android/privacy/play-data-disclosure">Google Mobile Ads data disclosure</a>.
      </p>
    </section>
    <section className={styles.section}>
      <h2>Google Play purchases</h2>
      <p>
        Where an ad-free product is available, Google Play handles checkout. Vyntra uses
        product and purchase information to recognise, restore and acknowledge your
        entitlement. GEAR APPS does not receive your payment-card number through Vyntra.
        Google maintains transaction information under its own policies and legal duties.
      </p>
    </section>
    <section className={styles.section}>
      <h2>Retention, deletion and support</h2>
      <p>
        Local data remains until you remove it through the available app controls, clear
        the app&apos;s storage in Android settings, or uninstall it. Copies outside app-private
        storage must be deleted separately. There is no Vyntra account to delete. Removing
        local data does not delete records held by Google, your source provider or an
        external player; use their privacy controls for those records.
      </p>
      <p>
        For privacy questions or requests, email <a href="mailto:support@barisariburnu.com.tr">support@barisariburnu.com.tr</a>.
        Support messages contain the contact information and details you choose to send;
        they are used to address your request and kept only as needed for that purpose
        or applicable obligations. Do not send passwords, private playlist URLs or purchase tokens.
      </p>
    </section>
    <section className={styles.section}>
      <h2>Children and policy updates</h2>
      <p>
        Vyntra is a general-purpose player, not a service designed specifically for children.
        Parents should control access to the sources they provide. Contact us if you believe
        personal information from a child was submitted to support. Changes to these
        practices will be reflected on this page with an updated effective date.
      </p>
    </section>
    <section className={styles.section} lang="tr">
      <h2>Türkçe özet</h2>
      <p>
        Vyntra hesap gerektirmez ve kanal sağlamaz. Listeler, kaynak bilgileri, favoriler,
        geçmiş ve ayarlar cihazınızda tutulur. Kaynak, rehber, logo ve yayın adreslerine
        bağlanıldığında bu adreslerin işletmecileri IP adresinizi ve gerekli istek bilgilerini
        alır. Uygun reklam yüzeylerinde Google reklam ve rıza SDK&apos;ları ağ, etkileşim,
        tanılama ve cihaz tanımlayıcılarını işleyebilir. Satın alımları Google Play yönetir.
        Cihaz verilerini Android uygulama ayarlarından silebilir, gerektiğinde uygulama
        içindeki gizlilik seçeneklerini yeniden açabilirsiniz. Gizlilik soruları için
        support@barisariburnu.com.tr adresine ulaşabilirsiniz.
      </p>
      <p><Link href="/projects/vyntra-app/">Vyntra Player</Link></p>
    </section>
  </article>
);

export async function getStaticProps() {
  return { props: { title: "Vyntra Player Privacy Policy" } };
}

export default VyntraPrivacyPage;
