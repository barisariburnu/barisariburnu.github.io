import Image from 'next/image';
import GitHubCalendar from 'react-github-calendar';
import { VscRepo, VscPerson } from 'react-icons/vsc';

import RepoCard from '@/components/RepoCard';
import { Repo, User } from '@/types';

import styles from '@/styles/GithubPage.module.css';

interface GithubPageProps {
  repos: Repo[];
  user: User | null;
}

const GithubPage = ({ repos, user }: GithubPageProps) => {
  const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME || 'barisariburnu';

  return (
    <div className={styles.layout}>
      <div className={styles.pageHeading}>
        <h1 className={styles.pageTitle}>GitHub</h1>
        <p className={styles.pageSubtitle}>
          Browse through my GitHub repositories and see what I&apos;ve been
          working on. These are some of my public repositories showcasing
          various projects and skills.
        </p>
      </div>

      <div className={styles.githubPage}>
        {user && (
          <div className={styles.profileSection}>
            <div className={styles.profileInfo}>
              <Image
                src={user.avatar_url}
                className={styles.avatar}
                alt={user.login}
                width={100}
                height={100}
                priority
              />
              <div className={styles.userInfo}>
                <h2 className={styles.username}>{user.login}</h2>
                <div className={styles.stats}>
                  <div className={styles.statItem}>
                    <VscRepo className={styles.statIcon} />
                    <span>{user.public_repos} repositories</span>
                  </div>
                  <div className={styles.statItem}>
                    <VscPerson className={styles.statIcon} />
                    <span>{user.followers} followers</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Popular Repositories</h3>
        </div>
        <div className={styles.reposContainer}>
          {repos.length ? repos.map((repo) => (
            <RepoCard key={repo.id} repo={repo} />
          )) : (
            <p>Browse repositories on <a href={`https://github.com/${username}?tab=repositories`}>GitHub</a>.</p>
          )}
        </div>
        <div className={styles.contributions}>
          <GitHubCalendar
            username={username}
            hideColorLegend
            hideMonthLabels
            colorScheme="dark"
            theme={{
              dark: ['#161B22', '#0e4429', '#006d32', '#26a641', '#39d353'],
              light: ['#161B22', '#0e4429', '#006d32', '#26a641', '#39d353'],
            }}
            style={{
              width: '100%',
            }}
          />
        </div>
      </div>
    </div>
  );
};

async function readGitHub(url: string) {
  try {
    const response = await fetch(url);
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

export async function getStaticProps() {
  const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME || 'barisariburnu';
  const profileUrl = `https://api.github.com/users/${username}`;
  const [profile, repositories] = await Promise.all([
    readGitHub(profileUrl),
    readGitHub(`${profileUrl}/repos?sort=pushed&per_page=6`),
  ]);
  const user = typeof profile?.login === 'string' && typeof profile?.avatar_url === 'string'
    ? profile
    : null;
  const repos = Array.isArray(repositories) ? repositories : [];

  return {
    props: { title: 'GitHub', repos, user },
  };
}

export default GithubPage;
