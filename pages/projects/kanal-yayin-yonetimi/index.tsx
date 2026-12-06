import Link from "next/link";
import styles from "@/styles/KuvvetLegal.module.css";

const ChannelPublishingPage = () => (
  <article className={styles.container}>
    <div className={styles.eyebrow}>Desktop tool</div>
    <h1 className={styles.title}>Kanal Yayın Yönetimi</h1>
    <p className={styles.updated}>Video publishing for authorized YouTube channels</p>

    <section className={styles.section}>
      <h2>About the tool</h2>
      <p>
        Kanal Yayın Yönetimi uploads videos prepared on the channel owner&apos;s computer.
        It supports Matchday Arcade and other YouTube channels that the owner connects
        individually. Google&apos;s consent screen identifies the app as Ayetlerden Hikayeler.
      </p>
    </section>
    <section className={styles.section}>
      <h2>How it uses Google access</h2>
      <p>
        The tool confirms the selected YouTube channel, submits videos with the title,
        description and visibility chosen by the owner, and reads the upload status to
        update the local queue. The owner signs in with Google and chooses whether to
        authorize access for the selected channel.
      </p>
      <p>
        Read the <Link href="/projects/kanal-yayin-yonetimi/privacy/">privacy policy</Link>{" "}
        for details about Google data, storage and revoking access.
      </p>
    </section>
  </article>
);

export async function getStaticProps() {
  return { props: { title: "Kanal Yayın Yönetimi" } };
}

export default ChannelPublishingPage;
