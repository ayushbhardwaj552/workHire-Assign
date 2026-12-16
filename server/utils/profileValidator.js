import { AppError } from '../utils/AppError.js';

const PLACEHOLDER_VALUES = new Set(['null', 'undefined', 'n/a', 'na', 'none', 'not specified', '-']);

function cleanString(value) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed || PLACEHOLDER_VALUES.has(trimmed.toLowerCase())) {
    return '';
  }
  return trimmed;
}

function cleanUrl(value) {
  const str = cleanString(value);
  if (!str) return '';

  // Allow bare domains like github.com/user or linkedin.com/in/user by normalizing to https://
  let candidate = str;
  if (!/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(candidate) && /^[\w.-]+\.[a-z]{2,}(\/|$)/i.test(candidate)) {
    candidate = `https://${candidate}`;
  }

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

function cleanStringArray(value) {
  if (!Array.isArray(value)) return [];
  const seen = new Set();
  const result = [];

  for (const item of value) {
    const cleaned = cleanString(typeof item === 'string' ? item : String(item ?? ''));
    if (cleaned && !seen.has(cleaned.toLowerCase())) {
      seen.add(cleaned.toLowerCase());
      result.push(cleaned);
    }
  }
  return result;
}

/**
 * Validates and normalizes the extracted resume JSON into a consistent schema.
 * Drops empty entries so the frontend never renders blank cards or sections.
 * @param {unknown} rawProfile
 */
export function validateAndNormalizeProfile(rawProfile) {
  if (!rawProfile || typeof rawProfile !== 'object' || Array.isArray(rawProfile)) {
    throw new AppError(
      'AI returned an unexpected data structure while organizing the resume.',
      502,
      'INVALID_PROFILE_STRUCTURE'
    );
  }

  const social = rawProfile.socialLinks && typeof rawProfile.socialLinks === 'object'
    ? rawProfile.socialLinks
    : {};

  const rawSkills = rawProfile.skills && typeof rawProfile.skills === 'object'
    ? rawProfile.skills
    : {};

  const education = Array.isArray(rawProfile.education)
    ? rawProfile.education
        .filter((item) => item && typeof item === 'object')
        .map((item) => ({
          institution: cleanString(item.institution),
          degree: cleanString(item.degree),
          field: cleanString(item.field),
          startYear: cleanString(item.startYear),
          endYear: cleanString(item.endYear),
          grade: cleanString(item.grade),
        }))
        .filter((item) => item.institution || item.degree || item.field)
    : [];

  const experience = Array.isArray(rawProfile.experience)
    ? rawProfile.experience
        .filter((item) => item && typeof item === 'object')
        .map((item) => ({
          company: cleanString(item.company),
          position: cleanString(item.position),
          duration: cleanString(item.duration),
          description: cleanStringArray(item.description),
        }))
        .filter((item) => item.company || item.position || item.description.length > 0)
    : [];

  const projects = Array.isArray(rawProfile.projects)
    ? rawProfile.projects
        .filter((item) => item && typeof item === 'object')
        .map((item) => ({
          title: cleanString(item.title),
          description: cleanString(item.description),
          technologies: cleanStringArray(item.technologies),
          github: cleanUrl(item.github),
          liveDemo: cleanUrl(item.liveDemo),
        }))
        .filter((item) => item.title || item.description)
    : [];

  const skills = {
    programmingLanguages: cleanStringArray(rawSkills.programmingLanguages),
    frameworks: cleanStringArray(rawSkills.frameworks),
    databases: cleanStringArray(rawSkills.databases),
    tools: cleanStringArray(rawSkills.tools),
    other: cleanStringArray(rawSkills.other),
  };

  const normalized = {
    name: cleanString(rawProfile.name),
    headline: cleanString(rawProfile.headline),
    about: cleanString(rawProfile.about),
    email: cleanString(rawProfile.email),
    phone: cleanString(rawProfile.phone),
    location: cleanString(rawProfile.location),
    socialLinks: {
      linkedin: cleanUrl(social.linkedin),
      github: cleanUrl(social.github),
      portfolio: cleanUrl(social.portfolio),
    },
    education,
    experience,
    skills,
    projects,
    certifications: cleanStringArray(rawProfile.certifications),
    achievements: cleanStringArray(rawProfile.achievements),
  };

  const totalSkillsCount =
    skills.programmingLanguages.length +
    skills.frameworks.length +
    skills.databases.length +
    skills.tools.length +
    skills.other.length;

  const hasMeaningfulContent = Boolean(
    normalized.name ||
      normalized.headline ||
      normalized.about ||
      normalized.email ||
      education.length ||
      experience.length ||
      projects.length ||
      totalSkillsCount ||
      normalized.certifications.length ||
      normalized.achievements.length
  );

  if (!hasMeaningfulContent) {
    throw new AppError(
      'Could not extract meaningful resume details from this PDF. Please verify the file is a resume.',
      422,
      'NO_RESUME_PROFILE_FOUND'
    );
  }

  return normalized;
}
