[한국어 문서](README.ko.md)

# Seung Ho Bae — Personal Portfolio

Personal portfolio of **Seung Ho Bae**, a Financial AI Platform Engineer at KB Kookmin Bank. The site presents my professional experience, selected engineering projects, technical writing, and independent side projects.

- **Live site:** https://baeseungho.vercel.app
- **GitHub:** https://github.com/BaeDoge
- **Primary focus:** AI services, backend engineering, cloud infrastructure, and product-minded development

![Portfolio home page](docs/images/portfolio-home.png)

<details>
<summary>More portfolio screenshots</summary>

### Full portfolio overview
A longer capture showing the portfolio layout and its main sections.

![Full portfolio overview](docs/images/portfolio-full.png)

### Technical blog article
An example of a technical article page within the portfolio.

![Technical blog article](docs/images/portfolio-blog-post.png)

</details>

## What you can explore

- **About:** Professional experience, education, technical skills, awards, and research / conference-paper experience
- **Work:** Project write-ups covering production AI services and independent projects
- **Blog:** Technical notes and articles
- **Gallery:** Selected project and event highlights
- **AI assistant:** A portfolio Q&A interface grounded in profile and project information

## Selected professional projects

The Work page presents these projects first, in a deliberate order, before independent work:

1. [KB Video Consulting System — New Features and Operations](https://baeseungho.vercel.app/en/work/kb-video-consulting)
2. [AI Learning Management Platform](https://baeseungho.vercel.app/en/work/ai-lms-platform)
3. [Generative AI Agent for KB's Customer Chatbot](https://baeseungho.vercel.app/en/work/kb-chatbot-agent)
4. [AI Virtual Agent PoC](https://baeseungho.vercel.app/en/work/ai-avatar-poc)
5. [KB AI Financial Assistant](https://baeseungho.vercel.app/en/work/kb-ai-financial-assistant)
6. [PPG-based Deep Learning Blood Pressure Estimation](https://baeseungho.vercel.app/en/work/etri_blood_pressure)
7. [Aerial Image Semantic Segmentation](https://baeseungho.vercel.app/en/work/aerial_segmentation)
8. [ADHD Prediction with Deep Learning](https://baeseungho.vercel.app/en/work/adhd-prediction)

## Personal projects

Projects outside the professional-project list are presented as independent engineering work, research, and automation tools.

| Project | Description |
| --- | --- |
| [Python Issue Crawler](https://github.com/BaeDoge/python-issue-crawler) | Evidence bundles, role-based LLM review, isolated code checks, bilingual MDX, and controlled multi-repository publishing |
| [20years-ago](https://github.com/BaeDoge/python-20years-ago-platform) | Event-date evidence, image licence and EXIF checks, LLM editorial review, and source-attributed card rendering |
| [AI News Crawler](https://github.com/BaeDoge/python-ai-news-crawler) | RSS and GitHub collection, optional LLM analysis with fallback, PDF/XLSX/JSON reporting, and email delivery |
| [BUYMA Price Manager](https://baeseungho.vercel.app/en/work/buyma-price-manager) · [GitHub](https://github.com/BaeDoge/python-buyma-management) | Product-price comparison, rule-based change proposals, pre-execution review, batch processing, and execution history |
| [Stay-at](https://naedonstay.vercel.app/) · [Case study](https://baeseungho.vercel.app/en/work/stay-at-hotel-research) · [GitHub](https://github.com/BaeDoge/nextjs-hotel-platform) | Accommodation discovery with multi-source ratings, Korean-language review insights, maps, and nearby places |
| [Threads Carousel Studio](https://baeseungho.vercel.app/en/work/ai-illustration-generator) · [GitHub](https://github.com/BaeDoge/python-image-generator) | A local GPU content pipeline connecting image generation, copy and image validation, and six-card carousel composition |
| [Java 8 Offline Setup Kit](https://github.com/BaeDoge/java8-develop-env) | CMD-based Java 8 and Gradle toolchain preparation for restricted Windows environments |
| [BAND NIGHT](https://github.com/BaeDoge/nextjs-band-concert-webpage) | Mobile-first concert invitation and audience participation platform |
| [Baejoon](https://github.com/BaeDoge/nextjs-tech-blog) | Technical learning blog for algorithms, troubleshooting, papers, and open-source analysis |
| [Team Calendar](https://github.com/BaeDoge/python-share-calender) | Shared team calendar, to-do, and work-document platform |
| [Knowledge Vault](https://github.com/BaeDoge/python-knowledge-store) | Searchable knowledge base using FastAPI and SQLite FTS5 |
| [Music Library](https://github.com/BaeDoge/python-youtube-audio-library-crawler) | Music catalog and duration-based background-music mixer |





## Competitions

| Participation | Project | Description |
| --- | --- | --- |
| Team | [KB Future Finance AI Challenge](https://baeseungho.vercel.app/en/work/kb_ai_financial_competion) | Student team project exploring an AI-assisted smart teller machine experience |
| Team | [Embedded Software Competition](https://baeseungho.vercel.app/en/work/embedded_software) | Four-person team project using an embedded board and LSTM to analyse brushing direction and missed areas; received the Arcdata CEO Award |
| Individual | [SK AI Challenge](https://baeseungho.vercel.app/en/work/sk-ai-challenge) | Semi-supervised object detection for autonomous-driving camera images |

## Technology

- **Frontend:** Next.js 16, React 19, TypeScript, Once UI
- **Internationalisation and content:** next-intl, Markdown, MDX
- **Portfolio assistant:** Hugging Face Transformers.js embeddings, Supabase vector search, Groq streaming responses
- **Deployment and integrations:** Vercel, Supabase, GitHub Actions

## Architecture

![Portfolio and assistant architecture](docs/diagrams/portfolio-architecture.svg)

The portfolio is a localized Next.js application. Work and blog articles are maintained as MDX content, while shared components render code, tables, callouts, and figures. The optional portfolio assistant embeds a question, retrieves matching knowledge chunks from Supabase, and streams a response from Groq. Local profile documents under `kb/` provide a fallback when retrieval is unavailable.

## Portfolio assistant

The chat assistant follows a retrieval-augmented generation flow:

1. Converts a question into an embedding using Xenova/paraphrase-multilingual-MiniLM-L12-v2.
2. Searches portfolio content through the Supabase match_chunks function.
3. Streams a response from the configured Groq model.
4. Falls back to the local profile documents in kb/ when embedding or retrieval is unavailable.

The assistant depends on external services and their credentials. Its responses are generated from the available portfolio knowledge base and should be treated as an aid for navigating the portfolio, not as a replacement for direct confirmation.

## Run locally

**Requirements:** Node.js 24.x and npm.

    git clone https://github.com/BaeDoge/nextjs-portfolio.git
    cd nextjs-portfolio
    npm ci

Create a local environment file:

    cp .env.example .env.local

On Windows Command Prompt:

    copy .env.example .env.local

Add the credentials required by the features you want to run, then start the development server:

    npm run dev

Open http://localhost:3000.

For a production build:

    npm run build
    npm start

## Environment variables

Copy .env.example and configure only the integrations you use.

| Variable | Purpose |
| --- | --- |
| NEXT_PUBLIC_SUPABASE_URL | Supabase project URL |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | Public Supabase client integrations |
| SUPABASE_SERVICE_ROLE_KEY | Server-side vector search and privileged database operations |
| GROQ_API_KEY | Portfolio chat completions |
| GROQ_MODEL | Optional Groq model override |
| PAGE_ACCESS_PASSWORD | Password for the portfolio admin page |
| RESEND_API_KEY | Contact and email delivery integrations |
| CRON_SECRET | Protects health and keepalive endpoints |
| GITHUB_TOKEN | Optional read-only GitHub API token |

Never commit .env.local or production credentials. In particular, keep SUPABASE_SERVICE_ROLE_KEY, GROQ_API_KEY, RESEND_API_KEY, and CRON_SECRET on the server.

## Adding a project

Project pages are written as MDX files:

- Korean: src/app/[locale]/work/projects/*.mdx
- English: src/app/[locale]/work/projects/en/*.mdx

Use the same filename in both locations so the locale switcher can find the translated page. Frontmatter supports title, publishedAt, summary, images, tag, and link. The Work page separates professional projects, team and individual competitions, and independent personal projects.

The MDX renderer supports reusable components such as Feedback, Table, AccordionGroup, TechStack, MetricRow, CalloutBox, and ImageGrid.

## Repository structure

    src/
      app/[locale]/
        work/projects/       # Korean project pages and en/ translations
        blog/                # Portfolio articles
      components/            # Shared UI and MDX components
      resources/             # Profile and site content
      utils/                 # RAG, GitHub, SEO, and helper logic
    kb/                      # Assistant reference documents
    scripts/                 # Maintenance and integration scripts

## Licence

The repository's own LICENSE states CC BY-NC 4.0 for the material covered by that file. This site was built from the Once UI / Magic Portfolio project, and upstream template files, third-party packages, fonts, and visual assets may retain their own licence terms. The repository's LICENSE does not replace or override those terms. Review the upstream project and each asset's licence before reuse or redistribution.
