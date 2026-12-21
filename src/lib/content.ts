import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const DETAILS_DIR = path.join(process.cwd(), 'My Details');

export interface MarkdownDocument<TData extends Record<string, unknown> = Record<string, string>> {
  data: TData;
  content: string;
}

export interface ProjectScreenshot {
  src: string;
  name: string;
  label: string;
}

export interface ProjectEvidenceItem {
  capability: string;
  detail: string;
  url: string;
  fileLabel: string;
}

export interface ProjectFrontmatter {
  title?: string;
  category?: string;
  status?: string;
  short_description?: string;
  problem?: string;
  contribution?: string;
  team_context?: string;
  architecture?: string[];
  github?: string;
  demo?: string;
  demo_label?: string;
  docs?: string;
  evidence?: ProjectEvidenceItem[];
  [key: string]: unknown;
}

export interface ProjectItem {
  name: string;
  description: MarkdownDocument<ProjectFrontmatter>;
  techStack: MarkdownDocument<Record<string, string>>;
  features: MarkdownDocument<Record<string, string>>;
  screenshots: ProjectScreenshot[];
}

export interface ProfileStats {
  codechefUsername: string;
  codechefSolved: string;
  codechefRating: string;
  codechefHighestRating: string;
  codechefStars: string;
  codechefDivision: string;
  codechefUrl: string;
  leetcodeUsername: string;
  leetcodeSolved: string;
  leetcodeBreakdown: string;
  leetcodeUrl: string;
  combinedSolved: string;
  verifiedDate: string;
}

export interface AchievementData {
  title: string;
  organization?: string;
  date?: string;
  featured?: boolean | string;
  description?: string;
  skills?: string;
  verificationUrl?: string;
  url?: string;
}

export interface AchievementItem {
  id: string;
  category: string;
  folderName: string;
  data: AchievementData;
  content: string;
  image: string | null;
  badgeImage: string | null;
  previewImage: string | null;
  pdf: string | null;
}

const PROJECT_ORDER = [
  'ArogyaMitra',
  'AI Algo Coach',
  'VSK AI Connect',
];

const SCREENSHOT_ORDER = [
  'landing-preview.png',
  'live-preview.png',
];

const SCREENSHOT_LABELS: Record<string, string> = {
  'landing-preview.png': 'Live Public Portal UI',
  'live-preview.png': 'Live Application UI Preview',
};

export function getMarkdownContent(fileName: string) {
  try {
    const filePath = path.join(process.cwd(), 'My Details', fileName);

    if (!fs.existsSync(filePath)) {
      return {
        data: {},
        content: `*Content not found for ${fileName}*`,
      };
    }

    const fileContents = fs.readFileSync(filePath, 'utf8');
    const parsed = matter(fileContents);
    return JSON.parse(JSON.stringify({ data: parsed.data, content: parsed.content }));
  } catch (error) {
    console.error(`Error reading ${fileName}:`, error);
    return { data: {}, content: `*Error loading content.*` };
  }
}

export function getProfileData(filename: string) {
  try {
    const filePath = path.join(DETAILS_DIR, 'Profile', filename);
    if (!fs.existsSync(filePath)) return null;
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const parsed = matter(fileContents);
    return JSON.parse(JSON.stringify({ data: parsed.data, content: parsed.content }));
  } catch (error) {
    console.error(`Error reading ${filename}:`, error);
    return null;
  }
}

export function getProfileStats(): ProfileStats {
  const doc = getProfileData('Stats.md');
  const d = (doc?.data || {}) as Partial<ProfileStats>;
  return {
    codechefUsername: d.codechefUsername || 'v_sai_krishna',
    codechefSolved: d.codechefSolved || '2,337',
    codechefRating: d.codechefRating || '1,468',
    codechefHighestRating: d.codechefHighestRating || '1,515',
    codechefStars: d.codechefStars || '2-Star',
    codechefDivision: d.codechefDivision || 'Div 3',
    codechefUrl: d.codechefUrl || 'https://www.codechef.com/users/v_sai_krishna',
    leetcodeUsername: d.leetcodeUsername || 'VAJJHA_SAI_KRISHNA',
    leetcodeSolved: d.leetcodeSolved || '263',
    leetcodeBreakdown: d.leetcodeBreakdown || '164 Easy · 95 Medium · 4 Hard',
    leetcodeUrl: d.leetcodeUrl || 'https://leetcode.com/u/VAJJHA_SAI_KRISHNA/',
    combinedSolved: d.combinedSolved || '2,600',
    verifiedDate: d.verifiedDate || 'December 21, 2026',
  };
}

export function getProjectData(projectName: string): ProjectItem | null {
  try {
    const projectPath = path.join(DETAILS_DIR, 'Projects', projectName);
    if (!fs.existsSync(projectPath)) return null;

    const safeParse = <T extends Record<string, unknown>>(filePath: string): MarkdownDocument<T> => {
      if (!fs.existsSync(filePath)) return { data: {} as T, content: '' };
      const parsed = matter(fs.readFileSync(filePath, 'utf8'));
      return JSON.parse(JSON.stringify({ data: parsed.data as T, content: parsed.content }));
    };

    const screenshotsDir = path.join(projectPath, 'screenshots');
    const screenshots: ProjectScreenshot[] = [];
    if (fs.existsSync(screenshotsDir)) {
      const files = fs
        .readdirSync(screenshotsDir)
        .filter((f) => /\.(png|jpe?g|webp|svg)$/i.test(f))
        .sort((a, b) => {
          const iA = SCREENSHOT_ORDER.indexOf(a);
          const iB = SCREENSHOT_ORDER.indexOf(b);
          if (iA === -1 && iB === -1) return a.localeCompare(b);
          if (iA === -1) return 1;
          if (iB === -1) return -1;
          return iA - iB;
        });
      for (const file of files) {
        screenshots.push({
          src: `/portfolio-assets/Projects/${projectName}/screenshots/${file}`,
          name: file,
          label:
            SCREENSHOT_LABELS[file] ||
            file.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' '),
        });
      }
    }

    return {
      name: projectName,
      description: safeParse<ProjectFrontmatter>(path.join(projectPath, 'Description.md')),
      techStack: safeParse<Record<string, string>>(path.join(projectPath, 'Tech Stack.md')),
      features: safeParse<Record<string, string>>(path.join(projectPath, 'Features.md')),
      screenshots,
    };
  } catch (error) {
    console.error(`Error reading project ${projectName}:`, error);
    return null;
  }
}

export function getAllProjects(): ProjectItem[] {
  try {
    const projectsDir = path.join(DETAILS_DIR, 'Projects');
    if (!fs.existsSync(projectsDir)) return [];

    const projectFolders = fs
      .readdirSync(projectsDir)
      .filter((file) => fs.statSync(path.join(projectsDir, file)).isDirectory())
      .sort((a, b) => {
        const idxA = PROJECT_ORDER.indexOf(a);
        const idxB = PROJECT_ORDER.indexOf(b);
        if (idxA === -1 && idxB === -1) return a.localeCompare(b);
        if (idxA === -1) return 1;
        if (idxB === -1) return -1;
        return idxA - idxB;
      });

    return projectFolders
      .map((folder) => getProjectData(folder))
      .filter((project): project is ProjectItem => project !== null);
  } catch (error) {
    console.error('Error reading all projects:', error);
    return [];
  }
}

export function getSocialLinks() {
  try {
    const filePath = path.join(DETAILS_DIR, 'Social Links', 'Links.md');
    if (!fs.existsSync(filePath)) return null;
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const parsed = matter(fileContents);
    return JSON.parse(JSON.stringify({ data: parsed.data, content: parsed.content }));
  } catch (error) {
    console.error('Error reading links:', error);
    return null;
  }
}

export function getAchievements(): AchievementItem[] {
  try {
    const achievementsDir = path.join(DETAILS_DIR, 'Certifications & Achievements');
    if (!fs.existsSync(achievementsDir)) return [];

    const categories = fs.readdirSync(achievementsDir).filter((file) => {
      return fs.statSync(path.join(achievementsDir, file)).isDirectory();
    });

    const allAchievements: AchievementItem[] = [];

    categories.forEach((category) => {
      const categoryPath = path.join(achievementsDir, category);
      const items = fs.readdirSync(categoryPath).filter((file) => {
        return fs.statSync(path.join(categoryPath, file)).isDirectory();
      });

      items.forEach((item) => {
        const itemPath = path.join(categoryPath, item);
        const achievementMdPath = path.join(itemPath, 'Achievement.md');

        if (fs.existsSync(achievementMdPath)) {
          const parsed = matter(fs.readFileSync(achievementMdPath, 'utf8'));

          const files = fs.readdirSync(itemPath);
          const image = files.find(
            (f) =>
              f.match(/\.(jpg|jpeg|png|webp|gif|svg)$/i) &&
              f !== 'badge.png' &&
              f !== 'preview.png' &&
              !f.toLowerCase().includes('badge')
          );
          const badgeImage = files.find(
            (f) => f.toLowerCase().includes('badge') && f.match(/\.(jpg|jpeg|png|webp|gif|svg)$/i)
          );
          const previewImage = files.find((f) => f === 'preview.png');
          const pdf = files.find((f) => f.match(/\.pdf$/i));

          const safeCat = category.replace(/\s*&\s*/g, ' and ');
          const safeItem = item.replace(/\s*&\s*/g, ' and ');

          allAchievements.push(
            JSON.parse(
              JSON.stringify({
                id: `${category}-${item}`.replace(/\s+/g, '-').toLowerCase(),
                category,
                folderName: item,
                data: parsed.data,
                content: parsed.content,
                image: image ? `/portfolio-assets/certifications/${safeCat}/${safeItem}/${image}` : null,
                badgeImage: badgeImage
                  ? `/portfolio-assets/certifications/${safeCat}/${safeItem}/${badgeImage}`
                  : null,
                previewImage: previewImage
                  ? `/portfolio-assets/certifications/${safeCat}/${safeItem}/${previewImage}`
                  : null,
                pdf: pdf ? `/portfolio-assets/certifications/${safeCat}/${safeItem}/${pdf}` : null,
              })
            )
          );
        }
      });
    });

    return allAchievements.sort((a, b) => {
      const isFeaturedA = a.data.featured === true || a.data.featured === 'true';
      const isFeaturedB = b.data.featured === true || b.data.featured === 'true';

      if (isFeaturedA && !isFeaturedB) return -1;
      if (!isFeaturedA && isFeaturedB) return 1;

      const timeA = a.data.date && a.data.date !== 'Update Date' ? new Date(a.data.date).getTime() : 0;
      const timeB = b.data.date && b.data.date !== 'Update Date' ? new Date(b.data.date).getTime() : 0;
      const validTimeA = isNaN(timeA) ? 0 : timeA;
      const validTimeB = isNaN(timeB) ? 0 : timeB;
      return validTimeB - validTimeA;
    });
  } catch (error) {
    console.error('Error reading achievements:', error);
    return [];
  }
}
