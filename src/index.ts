import axios from 'axios';
import * as cheerio from 'cheerio';
import https from 'https';

/**
 * Interface representing a trending GitHub repository
 */
interface TrendingRepo {
  rank: number;
  username: string;
  repoName: string;
  url: string;
  description: string;
  language: string;
  stars: string;
  forks: string;
  todayStars: string;
}

/**
 * Configuration for the HTTP request
 */
const HTTPS_AGENT = new https.Agent({
  rejectUnauthorized: false // Bypass SSL verification (use only for testing environments)
});

/**
 * User-Agent header to mimic a real browser
 */
const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36';

/**
 * Fetches GitHub trending repositories for the specified language
 * @param language Optional programming language filter (e.g., 'python', 'javascript')
 * @returns Promise resolving to an array of trending repositories
 * @throws Error if the request fails or parsing fails
 */
async function fetchGitHubTrending(language?: string): Promise<TrendingRepo[]> {
  // Construct the URL
  let url = 'https://github.com/trending';
  if (language) {
    url += `/${language}`;
  }
  url += '?since=daily';

  console.log(`Fetching trending repositories from: ${url}`);

  try {
    const { data } = await axios.get(url, {
      httpsAgent: HTTPS_AGENT,
      headers: {
        'User-Agent': USER_AGENT,
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
        'Cache-Control': 'no-cache'
      },
      timeout: 10000 // 10 second timeout
    });

    const $ = cheerio.load(data);
    const repos: TrendingRepo[] = [];

    // Each repository is contained in an article element with class "Box-row"
    $('article.Box-row').each((index, element) => {
      if (index >= 10) return; // Limit to top 10

      const repo = $(element);

      // Extract username and repository name
      const titleLink = repo.find('h2 a');
      const titleText = titleLink.text().trim();
      const [username, repoName] = titleText.split('/').map(s => s.trim());
      const relativeUrl = titleLink.attr('href') || '';
      const fullUrl = `https://github.com${relativeUrl}`;

      // Description
      const description = repo.find('p').text().trim() || 'No description';

      // Language
      const language = repo.find('[itemprop="programmingLanguage"]').text().trim() || 'Not specified';

      // Stars and forks (using aria-label)
      const starLink = repo.find('a[href*="stargazers"]');
      const stars = starLink.attr('aria-label')?.replace(' stars', '').trim() || starLink.text().trim() || 'N/A';

      const forkLink = repo.find('a[href*="forks"]');
      const forks = forkLink.attr('aria-label')?.replace(' forks', '').trim() || forkLink.text().trim() || 'N/A';

      // Today's stars
      const todayStarsElem = repo.find('span.d-inline-block.float-sm-right');
      let todayStars = todayStarsElem.text().trim();
      // Remove "stars today" text if present
      todayStars = todayStars.replace('stars today', '').trim() || 'N/A';

      repos.push({
        rank: index + 1,
        username: username || '',
        repoName: repoName || '',
        url: fullUrl,
        description,
        language,
        stars,
        forks,
        todayStars
      });
    });

    if (repos.length === 0) {
      console.warn('Warning: No repositories found. GitHub page structure may have changed.');
    }

    return repos;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Failed to fetch GitHub trending: ${error.message}`);
    }
    throw error;
  }
}

/**
 * Formats a repository object into a readable string
 * @param repo Repository object to format
 * @returns Formatted string representation
 */
function formatRepo(repo: TrendingRepo): string {
  return `
#${repo.rank} ${repo.username}/${repo.repoName}
  URL: ${repo.url}
  Description: ${repo.description}
  Language: ${repo.language}
  Stars: ${repo.stars} | Forks: ${repo.forks}
  Today's stars: ${repo.todayStars}
  `;
}

/**
 * Displays trending repositories in a formatted table
 * @param repos Array of trending repositories
 */
function displayRepos(repos: TrendingRepo[]): void {
  console.log(`Found ${repos.length} trending repositories:\n`);

  // Calculate column widths for better formatting
  const maxNameLength = Math.max(...repos.map(r => `${r.username}/${r.repoName}`.length));
  const maxLangLength = Math.max(...repos.map(r => r.language.length));

  // Header
  console.log('Rank  Repository'.padEnd(maxNameLength + 8) + 'Language'.padEnd(maxLangLength + 4) + 'Stars   Today');
  console.log('-'.repeat(maxNameLength + maxLangLength + 30));

  // Rows
  repos.forEach(repo => {
    const name = `${repo.username}/${repo.repoName}`;
    console.log(
      `#${repo.rank.toString().padEnd(3)} ` +
      `${name.padEnd(maxNameLength + 4)}` +
      `${repo.language.padEnd(maxLangLength + 4)}` +
      `${repo.stars.padEnd(8)}` +
      `${repo.todayStars}`
    );
  });

  console.log('\n'); // Extra newline for readability
}

/**
 * Main function - entry point of the script
 */
async function main(): Promise<void> {
  try {
    // Parse command line arguments
    const args = process.argv.slice(2);
    let language: string | undefined;

    if (args.length > 0) {
      language = args[0];
      console.log(`Fetching GitHub daily trending repositories for ${language}...\n`);
    } else {
      console.log('Fetching GitHub daily trending repositories...\n');
    }

    const repos = await fetchGitHubTrending(language);

    if (repos.length === 0) {
      console.log('No trending repositories found.');
      console.log('This could be due to:');
      console.log('1. No repositories trending for the specified language');
      console.log('2. GitHub page structure has changed');
      console.log('3. Network issues preventing data retrieval');
      return;
    }

    // Display in both detailed and table format
    displayRepos(repos);

    // Also show detailed view
    console.log('Detailed view:');
    repos.forEach(repo => {
      console.log(formatRepo(repo));
    });

    console.log(`\nData fetched at: ${new Date().toISOString()}`);
    console.log(`Total repositories: ${repos.length}`);

  } catch (error) {
    console.error('\n❌ Error fetching trending repositories:');
    if (error instanceof Error) {
      console.error(`   ${error.message}`);
    } else {
      console.error(`   ${error}`);
    }
    console.error('\nTroubleshooting tips:');
    console.error('1. Check your internet connection');
    console.error('2. Verify GitHub is accessible from your network');
    console.error('3. Try again later if GitHub is experiencing issues');
    process.exit(1);
  }
}

main();