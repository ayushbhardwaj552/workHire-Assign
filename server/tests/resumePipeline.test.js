import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { createApp } from '../app.js';
import { extractProfileWithGemini } from '../services/geminiService.js';
import { extractTextFromPdf } from '../services/pdfParser.js';
import { AppError } from '../utils/AppError.js';
import { validateAndNormalizeProfile } from '../utils/profileValidator.js';
import { createBlankTextPdfBuffer, createTextPdfBuffer } from './helpers/pdfGenerator.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const UPLOADS_DIR = path.resolve(__dirname, '..', 'uploads');
const TMP_FIXTURES_DIR = path.resolve(__dirname, '.tmp-fixtures');

async function startTestServer(deps) {
  const app = createApp(deps);
  return new Promise((resolve) => {
    const server = app.listen(0, '127.0.0.1', () => {
      const address = server.address();
      resolve({
        server,
        baseUrl: `http://127.0.0.1:${address.port}`,
      });
    });
  });
}

async function postResumeFile(baseUrl, buffer, filename, mimeType = 'application/pdf') {
  const formData = new FormData();
  const blob = new Blob([buffer], { type: mimeType });
  formData.append('resume', blob, filename);

  const response = await fetch(`${baseUrl}/api/resume/generate`, {
    method: 'POST',
    body: formData,
  });

  const body = await response.json();
  return { status: response.status, body };
}

describe('Resume2Portfolio Backend Pipeline (All 10 Test Cases)', () => {
  before(async () => {
    process.env.NODE_ENV = 'test';
    await fs.mkdir(TMP_FIXTURES_DIR, { recursive: true });
  });

  after(async () => {
    await fs.rm(TMP_FIXTURES_DIR, { recursive: true, force: true });
  });

  it('TC1: Valid resume with all sections extracts text, validates structure, and cleans temp files', async () => {
    const resumePdf = createTextPdfBuffer([
      'Aarav Mehta',
      'Senior Full Stack Engineer',
      'aarav.mehta@example.com | +91-9876543210 | Bengaluru, India',
      'GitHub: https://github.com/aaravmehta | LinkedIn: https://linkedin.com/in/aaravmehta',
      'EXPERIENCE',
      'TechNova Systems - Software Engineer (2022 - Present)',
      '- Built REST and GraphQL microservices in Node.js and Express.',
      '- Reduced p95 latency by 38% using Redis caching.',
      'EDUCATION',
      'IIT Delhi - B.Tech in Computer Science (2018 - 2022) CGPA: 8.9/10',
      'SKILLS',
      'Languages: JavaScript, Python, SQL | Frameworks: React, Express | Databases: PostgreSQL, MongoDB | Tools: Docker, Git',
      'PROJECTS',
      'CodePulse - Real-time CI/CD monitor built with React and Node.js',
      'CERTIFICATIONS',
      'AWS Certified Developer - Associate',
      'ACHIEVEMENTS',
      'Winner, Smart India Hackathon 2021',
    ]);

    const mockStructuredOutput = {
      name: 'Aarav Mehta',
      headline: 'Senior Full Stack Engineer',
      about: 'Full Stack Engineer experienced in Node.js, Express, and React microservices.',
      email: 'aarav.mehta@example.com',
      phone: '+91-9876543210',
      location: 'Bengaluru, India',
      socialLinks: {
        linkedin: 'https://linkedin.com/in/aaravmehta',
        github: 'https://github.com/aaravmehta',
        portfolio: '',
      },
      education: [
        {
          institution: 'IIT Delhi',
          degree: 'B.Tech',
          field: 'Computer Science',
          startYear: '2018',
          endYear: '2022',
          grade: '8.9/10',
        },
      ],
      experience: [
        {
          company: 'TechNova Systems',
          position: 'Software Engineer',
          duration: '2022 - Present',
          description: [
            'Built REST and GraphQL microservices in Node.js and Express.',
            'Reduced p95 latency by 38% using Redis caching.',
          ],
        },
      ],
      skills: {
        programmingLanguages: ['JavaScript', 'Python', 'SQL'],
        frameworks: ['React', 'Express'],
        databases: ['PostgreSQL', 'MongoDB'],
        tools: ['Docker', 'Git'],
        other: [],
      },
      projects: [
        {
          title: 'CodePulse',
          description: 'Real-time CI/CD monitor built with React and Node.js',
          technologies: ['React', 'Node.js'],
          github: '',
          liveDemo: '',
        },
      ],
      certifications: ['AWS Certified Developer - Associate'],
      achievements: ['Winner, Smart India Hackathon 2021'],
    };

    let capturedExtractedText = '';
    const { server, baseUrl } = await startTestServer({
      extractProfileWithGemini: async (text) => {
        capturedExtractedText = text;
        return mockStructuredOutput;
      },
    });

    try {
      const { status, body } = await postResumeFile(baseUrl, resumePdf, 'aarav_resume.pdf');
      assert.equal(status, 200);
      assert.equal(body.success, true);
      assert.match(capturedExtractedText, /Aarav Mehta/);
      assert.match(capturedExtractedText, /TechNova Systems/);
      assert.equal(body.data.name, 'Aarav Mehta');
      assert.equal(body.data.experience.length, 1);
      assert.equal(body.data.projects.length, 1);
      assert.equal(body.data.certifications.length, 1);

      const remainingUploads = await fs.readdir(UPLOADS_DIR).catch(() => []);
      assert.equal(remainingUploads.length, 0);
    } finally {
      server.close();
    }
  });

  it('TC2: Resume without work experience omits experience items cleanly', () => {
    const profile = validateAndNormalizeProfile({
      name: 'Priya Nair',
      headline: 'CS Graduate',
      about: 'Recent computer science graduate focused on frontend engineering.',
      email: 'priya@example.com',
      phone: '',
      location: 'Kochi, India',
      socialLinks: { linkedin: '', github: 'github.com/priyanair', portfolio: '' },
      education: [
        {
          institution: 'NIT Calicut',
          degree: 'B.Tech',
          field: 'Computer Science',
          startYear: '2021',
          endYear: '2025',
          grade: '9.1 CGPA',
        },
      ],
      experience: [],
      skills: {
        programmingLanguages: ['JavaScript', 'C++'],
        frameworks: ['React'],
        databases: [],
        tools: ['Git'],
        other: [],
      },
      projects: [{ title: 'TaskFlow', description: 'Kanban app', technologies: ['React'], github: '', liveDemo: '' }],
      certifications: [],
      achievements: [],
    });

    assert.equal(profile.experience.length, 0);
    assert.equal(profile.socialLinks.github, 'https://github.com/priyanair');
  });

  it('TC3: Resume without projects keeps projects array empty', () => {
    const profile = validateAndNormalizeProfile({
      name: 'Rohan Kulkarni',
      headline: 'Backend Developer',
      about: 'Backend developer specializing in API design.',
      email: 'rohan@example.com',
      phone: '',
      location: '',
      socialLinks: { linkedin: '', github: '', portfolio: '' },
      education: [],
      experience: [
        {
          company: 'Acme Cloud',
          position: 'Backend Engineer',
          duration: '2021 - 2024',
          description: ['Maintained Node.js APIs'],
        },
      ],
      skills: { programmingLanguages: ['JavaScript'], frameworks: ['Express'], databases: ['MongoDB'], tools: [], other: [] },
      projects: [{ title: '', description: '', technologies: [], github: '', liveDemo: '' }],
      certifications: [],
      achievements: [],
    });

    assert.equal(profile.projects.length, 0);
    assert.equal(profile.experience.length, 1);
  });

  it('TC4: Resume without certifications filters placeholder values and returns empty certifications', () => {
    const profile = validateAndNormalizeProfile({
      name: 'Elena Vance',
      headline: 'Product Engineer',
      about: 'Engineer building web products.',
      email: 'elena@example.com',
      phone: 'N/A',
      location: 'Remote',
      socialLinks: { linkedin: '', github: '', portfolio: '' },
      education: [],
      experience: [],
      skills: { programmingLanguages: ['Python'], frameworks: [], databases: [], tools: [], other: [] },
      projects: [],
      certifications: ['N/A', 'None', ''],
      achievements: [],
    });

    assert.equal(profile.phone, '');
    assert.deepEqual(profile.certifications, []);
  });

  it('TC5: Resume with missing contact information still validates successfully', () => {
    const profile = validateAndNormalizeProfile({
      name: 'Samir Patel',
      headline: 'Systems Programmer',
      about: 'Focused on high-performance backend tooling.',
      email: '',
      phone: '',
      location: '',
      socialLinks: { linkedin: '', github: '', portfolio: '' },
      education: [],
      experience: [{ company: 'CoreLabs', position: 'Engineer', duration: '2023', description: ['Optimized builds'] }],
      skills: { programmingLanguages: ['Rust', 'Go'], frameworks: [], databases: [], tools: [], other: [] },
      projects: [],
      certifications: [],
      achievements: [],
    });

    assert.equal(profile.email, '');
    assert.equal(profile.socialLinks.github, '');
    assert.equal(profile.name, 'Samir Patel');
  });

  it('TC6: Invalid file format (.txt) is rejected with 400 and clean JSON error', async () => {
    const { server, baseUrl } = await startTestServer();
    try {
      const { status, body } = await postResumeFile(
        baseUrl,
        Buffer.from('Not a PDF resume'),
        'resume.txt',
        'text/plain'
      );
      assert.equal(status, 400);
      assert.equal(body.success, false);
      assert.equal(body.error.code, 'INVALID_FILE_TYPE');
    } finally {
      server.close();
    }
  });

  it('TC7: Empty or corrupted PDF returns 400 and leaves no temp file behind', async () => {
    const { server, baseUrl } = await startTestServer();
    try {
      // 0-byte PDF
      const emptyRes = await postResumeFile(baseUrl, Buffer.alloc(0), 'empty.pdf');
      assert.equal(emptyRes.status, 400);
      assert.equal(emptyRes.body.error.code, 'EMPTY_FILE');

      // Corrupted PDF bytes with %PDF- header
      const corruptRes = await postResumeFile(
        baseUrl,
        Buffer.from('%PDF-1.4\n%%corrupt-garbage-bytes'),
        'corrupt.pdf'
      );
      assert.equal(corruptRes.status, 400);
      assert.equal(corruptRes.body.success, false);

      const remainingUploads = await fs.readdir(UPLOADS_DIR).catch(() => []);
      assert.equal(remainingUploads.length, 0);
    } finally {
      server.close();
    }
  });

  it('TC8: Scanned/blank PDF without extractable text returns 422 NO_EXTRACTABLE_TEXT', async () => {
    const blankPdf = createBlankTextPdfBuffer();
    const fixturePath = path.join(TMP_FIXTURES_DIR, 'scanned_blank.pdf');
    await fs.writeFile(fixturePath, blankPdf);

    await assert.rejects(
      () => extractTextFromPdf(fixturePath),
      (err) => err instanceof AppError && err.statusCode === 422 && err.code === 'NO_EXTRACTABLE_TEXT'
    );
  });

  it('TC9: Gemini API failures (quota, auth, malformed JSON, missing key) map to clean HTTP errors', async () => {
    // Missing key
    await assert.rejects(
      () => extractProfileWithGemini('Sample resume text', { apiKey: '' }),
      (err) => err instanceof AppError && err.statusCode === 500 && err.code === 'MISSING_GEMINI_API_KEY'
    );

    // Quota 429
    await assert.rejects(
      () =>
        extractProfileWithGemini('Sample resume text', {
          apiKey: 'test-key',
          aiClient: {
            models: {
              generateContent: async () => {
                const err = new Error('RESOURCE_EXHAUSTED: quota exceeded');
                err.status = 429;
                throw err;
              },
            },
          },
        }),
      (err) => err instanceof AppError && err.statusCode === 429 && err.code === 'GEMINI_QUOTA_EXCEEDED'
    );

    // Malformed JSON returned from Gemini
    await assert.rejects(
      () =>
        extractProfileWithGemini('Sample resume text', {
          apiKey: 'test-key',
          aiClient: {
            models: {
              generateContent: async () => ({ text: '{ invalid json' }),
            },
          },
        }),
      (err) => err instanceof AppError && err.statusCode === 502 && err.code === 'INVALID_AI_JSON'
    );

    // End-to-end HTTP route propagation on Gemini failure
    const validPdf = createTextPdfBuffer([
      'Jordan Lee',
      'Software Developer',
      'jordan@example.com',
      'Skills: JavaScript, React, Node.js',
    ]);
    const { server, baseUrl } = await startTestServer({
      extractProfileWithGemini: async () => {
        throw new AppError('AI service rate limit or quota exceeded.', 429, 'GEMINI_QUOTA_EXCEEDED');
      },
    });
    try {
      const { status, body } = await postResumeFile(baseUrl, validPdf, 'jordan.pdf');
      assert.equal(status, 429);
      assert.equal(body.success, false);
      assert.equal(body.error.code, 'GEMINI_QUOTA_EXCEEDED');
    } finally {
      server.close();
    }
  });

  it('TC10: Very short resume still extracts meaningfully and produces valid minimal profile', async () => {
    const shortPdf = createTextPdfBuffer([
      'Maya Lin - Software Engineer',
      'maya.lin@example.com',
      'Skills: Python, FastAPI, PostgreSQL',
    ]);
    const fixturePath = path.join(TMP_FIXTURES_DIR, 'short_resume.pdf');
    await fs.writeFile(fixturePath, shortPdf);

    const parsed = await extractTextFromPdf(fixturePath);
    assert.match(parsed.text, /Maya Lin/);
    assert.ok(parsed.charCount >= 25);

    const profile = validateAndNormalizeProfile({
      name: 'Maya Lin',
      headline: 'Software Engineer',
      about: '',
      email: 'maya.lin@example.com',
      phone: '',
      location: '',
      socialLinks: { linkedin: '', github: '', portfolio: '' },
      education: [],
      experience: [],
      skills: {
        programmingLanguages: ['Python'],
        frameworks: ['FastAPI'],
        databases: ['PostgreSQL'],
        tools: [],
        other: [],
      },
      projects: [],
      certifications: [],
      achievements: [],
    });

    assert.equal(profile.name, 'Maya Lin');
    assert.equal(profile.about, '');
    assert.equal(profile.experience.length, 0);
  });
});
