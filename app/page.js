import Navbar from '../components/Navbar';
import FeatureCard from '../components/FeatureCard';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main className={styles.main}>
        <h1 className={styles.heading}>Empowering Students to Learn Together</h1>
        <button className={styles.getStarted}>Get Started</button>

        <section className={styles.features}>
          <FeatureCard
            icon="/icons/upload.png"
            title="Upload Notes"
            description="Share your notes with others"
          />
          <FeatureCard
            icon="/icons/search.png"
            title="Search Notes"
            description="Find notes for your courses"
          />
          <FeatureCard
            icon="/icons/teamwork.png"
            title="Collaborate"
            description="Work together with classmates"
          />
        </section>
      </main>
    </>
  );
}
