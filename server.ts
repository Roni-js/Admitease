import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import compression from 'compression';
import type { ViteDevServer } from 'vite';
import {
  getSeoPageByPath,
  getSitemapEntries,
  isSeoNamespace,
} from './src/data/seoData.ts';
import { injectSeoHtml } from './src/utils/seo.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

function configuredOrigin(): string {
  return (
    process.env.SITE_URL?.trim().replace(/\/+$/, '') ??
    `http://localhost:${PORT}`
  );
}

function requestOrigin(req: Request): string {
  const configured = process.env.SITE_URL?.trim();
  if (configured) return configured.replace(/\/+$/, '');
  const host = req.get('host');
  return host ? `${req.protocol}://${host}` : configuredOrigin();
}

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function sitemapXml(origin: string): string {
  const urls = getSitemapEntries()
    .map(
      (entry) =>
        `  <url><loc>${xmlEscape(`${origin}${entry.path}`)}</loc><lastmod>${entry.lastmod}</lastmod></url>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
}

function robotsTxt(origin: string): string {
  return `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /admin/\n\nSitemap: ${origin}/sitemap.xml\n`;
}

function isAssetPath(pathname: string): boolean {
  return (
    pathname.startsWith('/assets/') ||
    pathname.startsWith('/src/') ||
    pathname.startsWith('/@vite/') ||
    pathname.startsWith('/@react-refresh') ||
    pathname.startsWith('/@id/') ||
    pathname.startsWith('/@fs/') ||
    pathname.startsWith('/node_modules/') ||
    pathname === '/favicon.jpg'
  );
}

app.set('trust proxy', 1);
app.use(express.json({ limit: '64kb' }));

// Persistent server-side enquiry store (write-only from public API to protect PII)
const DATA_DIR = path.resolve(__dirname, 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');

interface StoredEnquiry {
  referenceId: string;
  fullName: string;
  mobile: string;
  email: string;
  course: string;
  preferredLocation: string;
  source: string;
  appointmentDate?: string;
  appointmentSlot?: string;
  message?: string;
  utm?: Record<string, string>;
  consentAccepted: boolean;
  createdAt: string;
}

async function appendEnquiry(record: StoredEnquiry): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  let existing: StoredEnquiry[] = [];
  try {
    const raw = await fs.readFile(ENQUIRIES_FILE, 'utf-8');
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed as StoredEnquiry[];
    }
  } catch (err: unknown) {
    const code = (err as NodeJS.ErrnoException | undefined)?.code;
    if (code !== 'ENOENT') {
      throw err;
    }
  }
  existing.push(record);
  const tempPath = `${ENQUIRIES_FILE}.${crypto.randomUUID()}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(existing, null, 2), 'utf-8');
  await fs.rename(tempPath, ENQUIRIES_FILE);
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

const MOBILE_REGEX = /^[+]?[0-9\s-]{10,15}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'AdmitEase' });
});

app.post('/api/enquiries', async (req: Request, res: Response) => {
  try {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const fullName = cleanText(body.fullName, 120);
    const mobile = cleanText(body.mobile, 20);
    const email = cleanText(body.email, 160);
    const course = cleanText(body.course, 120);
    const preferredLocation = cleanText(body.preferredLocation, 120);
    const source = cleanText(body.source, 80) || 'website_form';
    const appointmentDate = cleanText(body.appointmentDate, 32);
    const appointmentSlot = cleanText(body.appointmentSlot, 40);
    const message = cleanText(body.message, 800);
    const consentAccepted = body.consentAccepted === true;

    const digitsOnly = mobile.replace(/\D/g, '');
    if (fullName.length < 2) {
      res.status(400).json({ error: 'Please enter your full name.' });
      return;
    }
    if (!MOBILE_REGEX.test(mobile) || digitsOnly.length < 10) {
      res.status(400).json({ error: 'Please enter a valid 10-digit mobile number.' });
      return;
    }
    if (!EMAIL_REGEX.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (!course) {
      res.status(400).json({ error: 'Please select an interested course.' });
      return;
    }
    if (!preferredLocation) {
      res.status(400).json({ error: 'Please share your preferred study location.' });
      return;
    }
    if (!consentAccepted) {
      res.status(400).json({ error: 'Please accept the privacy consent to proceed.' });
      return;
    }

    const utmRaw = body.utm;
    const utm: Record<string, string> = {};
    if (utmRaw && typeof utmRaw === 'object' && !Array.isArray(utmRaw)) {
      const allowedKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
      for (const key of allowedKeys) {
        const val = cleanText((utmRaw as Record<string, unknown>)[key], 120);
        if (val) utm[key] = val;
      }
    }

    const shortCode = crypto.randomBytes(3).toString('hex').toUpperCase();
    const referenceId = `AE-${new Date().getFullYear()}-${shortCode}`;
    const createdAt = new Date().toISOString();

    const record: StoredEnquiry = {
      referenceId,
      fullName,
      mobile,
      email,
      course,
      preferredLocation,
      source,
      consentAccepted,
      createdAt,
    };
    if (appointmentDate) record.appointmentDate = appointmentDate;
    if (appointmentSlot) record.appointmentSlot = appointmentSlot;
    if (message) record.message = message;
    if (Object.keys(utm).length > 0) record.utm = utm;

    await appendEnquiry(record);

    res.status(201).json({
      success: true,
      referenceId,
      savedAt: createdAt,
      message: 'Your admission enquiry has been securely recorded.',
    });
  } catch (err: unknown) {
    console.error('Failed to save enquiry:', err);
    res.status(500).json({
      error: 'We could not save your enquiry right now. Please try again in a moment.',
    });
  }
});

interface FinderInput {
  qualification: string;
  course: string;
  marks: string;
  entranceExam: string;
  location: string;
  budget: string;
}

const aiClient = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

app.post('/api/ai-college-finder', async (req: Request, res: Response) => {
  const body = (req.body ?? {}) as Record<string, unknown>;
  const profile: FinderInput = {
    qualification: cleanText(body.qualification, 100),
    course: cleanText(body.course, 100),
    marks: cleanText(body.marks, 60),
    entranceExam: cleanText(body.entranceExam, 100),
    location: cleanText(body.location, 100),
    budget: cleanText(body.budget, 80),
  };

  if (!profile.qualification || !profile.course || !profile.marks || !profile.location || !profile.budget) {
    res.status(400).json({ error: 'Please complete all required steps to generate recommendations.' });
    return;
  }

  if (!aiClient) {
    res.status(503).json({
      unavailable: true,
      error: 'Live AI guidance is currently unavailable; using structured pathway advisor.',
    });
    return;
  }

  try {
    const prompt = [
      'You are an honest, practical Indian higher education admission counsellor for AdmitEase.',
      'Analyse the following student profile and return structured educational pathway guidance.',
      'CRITICAL RULES:',
      '- Never invent fake tuition fees, guaranteed cutoffs, placement percentages, or guaranteed admission promises.',
      '- Do not fabricate rankings or claim partnership with specific institutions.',
      '- Give realistic, accurate guidance tailored to the Indian education system (UGC/AICTE/BCI/PCI context where relevant).',
      '- Recommend institution categories (e.g., Central/State Public Universities, Deemed Universities, Private Autonomous Institutions, National Institutes) and practical next steps.',
      `Student Profile:`,
      `- Highest Qualification: ${profile.qualification}`,
      `- Interested Course: ${profile.course}`,
      `- Academic Marks: ${profile.marks}`,
      `- Entrance Exam Status: ${profile.entranceExam || 'Not decided / None yet'}`,
      `- Preferred Location: ${profile.location}`,
      `- Approximate Budget: ${profile.budget}`,
    ].join('\n');

    const interaction = await aiClient.interactions.create({
      model: 'gemini-helium',
      input: prompt,
      store: false,
      system_instruction:
        'Provide concise, reassuring, realistic Indian college admission guidance in structured JSON. Never promise guaranteed admission or fabricate rankings/fees.',
      generation_config: {
        thinking_level: 'low',
      },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            headline: { type: 'string', description: 'Short 6-10 word summary of the recommended pathway.' },
            summary: { type: 'string', description: 'Two concise sentences evaluating the student profile.' },
            pathways: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  title: { type: 'string' },
                  institutionType: { type: 'string' },
                  fitReason: { type: 'string' },
                  suggestedExams: { type: 'string' },
                },
                required: ['title', 'institutionType', 'fitReason', 'suggestedExams'],
              },
            },
            actionSteps: {
              type: 'array',
              items: { type: 'string' },
            },
            budgetGuidance: { type: 'string' },
          },
          required: ['headline', 'summary', 'pathways', 'actionSteps', 'budgetGuidance'],
        },
      },
    });

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      throw new Error('Empty response received from AI service.');
    }

    const parsed: unknown = JSON.parse(rawText);
    res.json({
      source: 'gemini',
      recommendation: parsed,
    });
  } catch (err: unknown) {
    console.error('AI college finder error:', err);
    res.status(502).json({
      unavailable: true,
      error: 'Unable to reach live AI advisor right now. Switching to our structured rule-based guidance.',
    });
  }
});

async function startServer(): Promise<void> {
  let vite: ViteDevServer | undefined;

  app.use(compression({ threshold: 1024 }));

  app.use((_req: Request, res: Response, next) => {
    const devConnectSources = isProduction
      ? ''
      : ' ws://localhost:* wss://localhost:*';
    res.set({
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'SAMEORIGIN',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
      'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
      'Content-Security-Policy':
        `default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://connect.facebook.net; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://www.googletagmanager.com https://*.googletagmanager.com https://connect.facebook.net${devConnectSources}; frame-ancestors 'self'; base-uri 'self'; form-action 'self'`,
    });
    next();
  });

  app.get('/sitemap.xml', (_req: Request, res: Response) => {
    res.type('application/xml').send(sitemapXml(configuredOrigin()));
  });

  app.get('/robots.txt', (_req: Request, res: Response) => {
    res.type('text/plain').send(robotsTxt(configuredOrigin()));
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
  }

  app.get('*', async (req: Request, res: Response, next) => {
    if (isAssetPath(req.path)) {
      next();
      return;
    }

    const page = getSeoPageByPath(req.path);
    if (page) {
      try {
        let html: string;
        if (isProduction) {
          html = await fs.readFile(
            path.resolve(__dirname, 'dist/index.html'),
            'utf-8',
          );
        } else {
          const source = await fs.readFile(
            path.resolve(__dirname, 'index.html'),
            'utf-8',
          );
          html = await vite!.transformIndexHtml(req.originalUrl, source);
        }
        res
          .status(200)
          .set('Cache-Control', 'no-cache')
          .send(
            injectSeoHtml(
              html,
              page,
              requestOrigin(req),
              process.env.GSC_VERIFICATION,
            ),
          );
      } catch (err: unknown) {
        console.error('SEO HTML render error:', err);
        res.status(500).send('Unable to render this page.');
      }
      return;
    }

    if (isSeoNamespace(req.path) || req.path !== '/') {
      res.status(404).send('Page not found');
      return;
    }

    next();
  });

  if (!isProduction) {
    app.use(vite!.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distPath, {
        maxAge: 0,
        setHeaders(res: Response, filePath: string) {
          const hashedAsset =
            filePath.includes(`${path.sep}dist${path.sep}assets${path.sep}`) &&
            /-[A-Za-z0-9_-]{8,}\.[a-z0-9]+$/i.test(filePath);
          if (hashedAsset) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      }),
    );
    app.get('*', (_req: Request, res: Response) => {
      res.status(404).send('Page not found');
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AdmitEase server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err: unknown) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
