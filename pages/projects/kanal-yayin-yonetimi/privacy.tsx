import Link from "next/link";
import styles from "@/styles/KuvvetLegal.module.css";

const ChannelPublishingPrivacyPage = () => (
  <article className={styles.container}>
    <div className={styles.eyebrow}>Kanal Yayın Yönetimi</div>
    <h1 className={styles.title}>Privacy Policy</h1>

    <section className={styles.section}>
      <h2>Scope</h2>
      <p>
        This policy covers <Link href="/projects/kanal-yayin-yonetimi/">Kanal Yayın Yönetimi</Link>,
        the desktop tool identified as Ayetlerden Hikayeler on the Google consent screen.
        The tool uses YouTube API Services to upload videos to the channels their owner authorizes.
      </p>
    </section>
    <section className={styles.section}>
      <h2>What the tool accesses and why</h2>
      <p>
        The tool reads the authorized channel&apos;s name and ID, its uploads playlist and the
        video identifiers, descriptions, visibility and processing status needed to confirm
        delivery or avoid duplicates. It sends the selected media and upload details to YouTube,
        including the title, description, tags and visibility. YouTube makes each video
        available according to the visibility selected by the channel owner.
      </p>
      <p>
        Google processes sign-in and uploads under its{" "}
        <a href="https://policies.google.com/privacy">Privacy Policy</a>.
        The tool uses Google data for channel upload and verification as described here.
        Its use of information received from Google APIs follows the{" "}
        <a href="https://developers.google.com/terms/api-services-user-data-policy">
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements.
      </p>
    </section>
    <section className={styles.section}>
      <h2>Local storage</h2>
      <p>
        Windows protects saved authorization and resumable upload details under the local
        Windows user profile. Queue and log files retain video IDs and upload status so the
        channel owner can verify delivery and resume pending work.
      </p>
    </section>
    <section className={styles.section}>
      <h2>Revoke access or request deletion</h2>
      <p>
        You can remove the app&apos;s access from{" "}
        <a href="https://security.google.com/settings/security/permissions">
          Google Account permissions
        </a>
        . For questions, complaints or requests to remove local authorization and Google-derived
        records, contact <a href="mailto:support@barisariburnu.com.tr">support@barisariburnu.com.tr</a>.
        You can manage videos already on your channel in{" "}
        <a href="https://studio.youtube.com/">YouTube Studio</a>.
      </p>
    </section>
  </article>
);

export async function getStaticProps() {
  return { props: { title: "Kanal Yayın Yönetimi Privacy Policy" } };
}

export default ChannelPublishingPrivacyPage;
