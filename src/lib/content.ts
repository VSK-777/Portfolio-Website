import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const DETAILS_DIR = path.join(process.cwd(), 'My Details');

export interface MarkdownDocument<TData extends Record<string, unknown> = Record<string, string>> {
  data: TData;
  content: string;
}

export interface ProjectItem {
  name: string;
  description: MarkdownDocument<Record<string, string>>;
  techStack: MarkdownDocument<Record<string, string>>;
  features: MarkdownDocument<Record<string, string>>;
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

export function getMarkdownContent(fileName: string) {
  try {
    const filePath = path.join(process.cwd(), 'My Details', fileName);
    
    if (!fs.existsSync(filePath)) {
      return {
        data: {},
        content: `*Content not found for ${fileName}*`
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

export function getProjects() {
  try {
    const projectsDirectory = path.join(process.cwd(), 'My Details', 'Projects');
    
    if (!fs.existsSync(projectsDirectory)) {
      return [];
    }
    
    const folders = fs.readdirSync(projectsDirectory);
    
    return folders.map(folder => {
      const folderPath = path.join(projectsDirectory, folder);
      if (fs.statSync(folderPath).isDirectory()) {
        const descPath = path.join(folderPath, 'Description.md');
        const techPath = path.join(folderPath, 'TechStack.md');
        
        let description = { data: {}, content: '' };
        let techStack = { data: {}, content: '' };
        
        if (fs.existsSync(descPath)) {
          const parsed = matter(fs.readFileSync(descPath, 'utf8'));
          description = JSON.parse(JSON.stringify({ data: parsed.data, content: parsed.content }));
        }
        if (fs.existsSync(techPath)) {
          const parsed = matter(fs.readFileSync(techPath, 'utf8'));
          techStack = JSON.parse(JSON.stringify({ data: parsed.data, content: parsed.content }));
        }
        
        return {
          name: folder,
          description,
          techStack
        };
      }
      return null;
    }).filter(Boolean);
  } catch (error) {
    console.error("Error reading projects:", error);
    return [];
  }
}

export function getProjectData(projectName: string): ProjectItem | null {
  try {
    const projectPath = path.join(DETAILS_DIR, 'Projects', projectName);
    if (!fs.existsSync(projectPath)) return null;
    
    // Helper to safely parse and serialize
    const safeParse = (filePath: string): MarkdownDocument<Record<string, string>> => {
      if (!fs.existsSync(filePath)) return { data: {}, content: '' };
      const parsed = matter(fs.readFileSync(filePath, 'utf8'));
      return JSON.parse(JSON.stringify({ data: parsed.data, content: parsed.content }));
    };

    return {
      name: projectName,
      description: safeParse(path.join(projectPath, 'Description.md')),
      techStack: safeParse(path.join(projectPath, 'Tech Stack.md')),
      features: safeParse(path.join(projectPath, 'Features.md')),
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
    
    const projectFolders = fs.readdirSync(projectsDir).filter(file => {
      return fs.statSync(path.join(projectsDir, file)).isDirectory();
    });

    return projectFolders
      .map(folder => getProjectData(folder))
      .filter((project): project is ProjectItem => project !== null);
  } catch (error) {
    console.error("Error reading all projects:", error);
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
    console.error("Error reading links:", error);
    return null;
  }
}

export function getAchievements(): AchievementItem[] {
  try {
    const achievementsDir = path.join(DETAILS_DIR, 'Certifications & Achievements');
    if (!fs.existsSync(achievementsDir)) return [];
    
    const categories = fs.readdirSync(achievementsDir).filter(file => {
      return fs.statSync(path.join(achievementsDir, file)).isDirectory();
    });
    
    const allAchievements: AchievementItem[] = [];
    
    categories.forEach(category => {
      const categoryPath = path.join(achievementsDir, category);
      const items = fs.readdirSync(categoryPath).filter(file => {
        return fs.statSync(path.join(categoryPath, file)).isDirectory();
      });
      
      items.forEach(item => {
        const itemPath = path.join(categoryPath, item);
        const achievementMdPath = path.join(itemPath, 'Achievement.md');
        
        if (fs.existsSync(achievementMdPath)) {
          const parsed = matter(fs.readFileSync(achievementMdPath, 'utf8'));
          
          // Look for images, preview thumbnails, and PDFs
          const files = fs.readdirSync(itemPath);
          const image = files.find(f => f.match(/\.(jpg|jpeg|png|webp|gif|svg)$/i) && f !== 'badge.png' && f !== 'preview.png' && !f.toLowerCase().includes('badge'));
          const badgeImage = files.find(f => f.toLowerCase().includes('badge') && f.match(/\.(jpg|jpeg|png|webp|gif|svg)$/i));
          const previewImage = files.find(f => f === 'preview.png');
          const pdf = files.find(f => f.match(/\.pdf$/i));
          
          allAchievements.push(JSON.parse(JSON.stringify({
            id: `${category}-${item}`.replace(/\s+/g, '-').toLowerCase(),
            category,
            folderName: item,
            data: parsed.data,
            content: parsed.content,
            image: image ? `/portfolio-assets/Certifications & Achievements/${category}/${item}/${image}` : null,
            badgeImage: badgeImage ? `/portfolio-assets/Certifications & Achievements/${category}/${item}/${badgeImage}` : null,
            previewImage: previewImage ? `/portfolio-assets/Certifications & Achievements/${category}/${item}/${previewImage}` : null,
            pdf: pdf ? `/portfolio-assets/Certifications & Achievements/${category}/${item}/${pdf}` : null
          })));
        }
      });
    });
    
    // Sort by featured first, then by date (descending)
    return allAchievements.sort((a, b) => {
      const isFeaturedA = a.data.featured === true || a.data.featured === "true";
      const isFeaturedB = b.data.featured === true || b.data.featured === "true";
      
      if (isFeaturedA && !isFeaturedB) return -1;
      if (!isFeaturedA && isFeaturedB) return 1;
      
      const timeA = (a.data.date && a.data.date !== 'Update Date') ? new Date(a.data.date).getTime() : 0;
      const timeB = (b.data.date && b.data.date !== 'Update Date') ? new Date(b.data.date).getTime() : 0;
      const validTimeA = isNaN(timeA) ? 0 : timeA;
      const validTimeB = isNaN(timeB) ? 0 : timeB;
      return validTimeB - validTimeA;
    });
  } catch (error) {
    console.error("Error reading achievements:", error);
    return [];
  }
}
