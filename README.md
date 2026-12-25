# Interactive ECE Engineering Portfolio

A modern, responsive, VS Code-compatible personal portfolio website built for an **Electronics and Communication Engineering (ECE)** student using **React.js, Vite, Tailwind CSS, React Flow (`@xyflow/react`), Framer Motion, Recharts, React Hook Form, React Router, and Lucide React**.

Every piece of personal content lives separately inside `src/data/`, so you can update your name, skills, projects, education, certificates, and links without editing UI components.

---

## Features

- **Interactive Digital Identity Skill Network (`/network`)**
  - Central node (`MY DIGITAL IDENTITY`) connected to 8 expandable branches: Technical Skills (with 5 expandable subcategories), Communication Skills, Business Skills, Projects, Education, Certificates & Achievements, Hobbies & Interests, and Career Goals.
  - Pan, zoom, drag, animated SVG connections, Expand All / Collapse All, Reset View, Center Identity, Search (with auto-expand), Legend, and Detail Drawer.
  - Mobile-friendly expandable **Tree View** alternative (with a manual Map / Tree toggle on all screen sizes).
- **15 Complete Sections & Routes**
  - Home, About Me, Interactive Skill Network, Technical / Soft / Business Skills (with Recharts status breakdown chart), Education Timeline, Project Showcase + Dedicated Detail Pages, Certificates Gallery, Achievements, Experience & Activities, 5-Stage Career Roadmap, Hobbies & Interests, Resume & Intro Video (with dynamic print-ready sheet), Contact Form (React Hook Form validation), and custom 404 page.
- **Light & Dark Themes** with system preference detection and persistent local storage.
- **Global Search (`Ctrl + K` / `Cmd + K`)** across pages, skills, projects, and career goals.
- **Honesty-First Architecture**: Zero fabricated names, awards, certificates, work experience, academic results, follower stats, or fake form submissions.
- **Accessibility & Performance**: Semantic HTML, skip link, keyboard support (`Esc` closes overlays), focus rings, `prefers-reduced-motion` support, and route-level titles.

---

## Project Structure

```text
ece-portfolio/
├── public/
│   ├── favicon.svg              # Editable SVG favicon
│   └── assets/                  # Drop profile photo, intro video, project images, certificates here
├── src/
│   ├── components/
│   │   ├── layout/              # Navbar, Footer, Layout
│   │   ├── network/             # React Flow nodes, data builder, detail panel, mobile tree
│   │   └── ui/                  # Badges, section headers, empty states, global search modal
│   ├── context/                 # Light/Dark ThemeProvider
│   ├── data/                    # ⭐ EDIT YOUR PERSONAL CONTENT HERE
│   │   ├── profile.js           # Name, monogram, intro, photo, video, resume path, email, About Me
│   │   ├── skills.js            # Technical, Soft, Business skills & Career Goals + statuses
│   │   ├── education.js         # Degree, college, CGPA, Class 10/12, editable semesters
│   │   ├── projects.js          # Project entries with honest status labels
│   │   ├── certificates.js      # Verified certificates (clean empty state by default)
│   │   ├── achievements.js      # Verified achievements (clean empty state by default)
│   │   ├── experience.js        # Clubs & forums (Electromatrix Forum pre-loaded)
│   │   ├── roadmap.js           # 5-stage career progression milestones
│   │   ├── hobbies.js           # Hobbies & personal interests
│   │   ├── socialLinks.js       # LinkedIn, GitHub, LeetCode, HackerRank, Kaggle, Google Dev
│   │   └── navigation.js        # Header & search navigation config
│   ├── hooks/                   # usePageTitle helper
│   ├── pages/                   # All portfolio route pages
│   ├── App.jsx                  # Router & theme setup
│   ├── index.css                # Tailwind directives, grid utilities, React Flow & print styles
│   └── main.jsx                 # Entry point
├── .env.example                 # Optional Formspree contact form variable
├── .gitignore
├── eslint.config.js
├── netlify.toml                 # SPA routing config for Netlify
├── vercel.json                  # SPA routing config for Vercel
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## Quick Start in VS Code

1. Open **Visual Studio Code**.
2. Go to **File → Open Folder...** and select the `ece-portfolio` folder.
3. Open the integrated terminal inside VS Code:
   - Shortcut: Press `` Ctrl + ` `` (backtick) on Windows/Linux or `` Cmd + ` `` on macOS.
   - Menu: **Terminal → New Terminal**.
4. Run the installation command:
   ```bash
   npm install
   ```
5. Start the local development server:
   ```bash
   npm run dev
   ```
6. Click (or `Ctrl + Click`) the local URL printed in the terminal (usually `http://localhost:5173`).
7. **To stop the development server:** click inside the terminal and press `Ctrl + C` (then type `Y` if prompted on Windows).

### Production Build & Lint

```bash
npm run build      # Generates optimized production bundle in dist/
npm run preview    # Locally preview the dist/ build
npm run lint       # Run ESLint code quality checks
```

---

## How to Edit Your Personal Information

You do **not** need to edit React component files just to update your content:

| What to Change | File to Edit |
| :--- | :--- |
| Full name, monogram initials, bio, availability, photo, intro video, resume PDF, email | `src/data/profile.js` |
| Technical, soft, business skills & learning status | `src/data/skills.js` |
| Official degree title (B.Tech / B.E.), school names, future semester SGPA | `src/data/education.js` |
| Projects, statuses, GitHub & demo video links, screenshots | `src/data/projects.js` |
| Verified certificates (images/PDFs + links) | `src/data/certificates.js` |
| Verified achievements | `src/data/achievements.js` |
| Electromatrix Forum responsibilities, dates & other clubs/events | `src/data/experience.js` |
| Career roadmap milestone statuses | `src/data/roadmap.js` |
| Hobbies & personal interests | `src/data/hobbies.js` |
| LinkedIn, GitHub, LeetCode, HackerRank, Kaggle URLs | `src/data/socialLinks.js` |

### Adding Your Resume PDF & Media

1. Place your resume PDF at `public/resume.pdf`.
2. In `src/data/profile.js`, set:
   ```js
   fileUrl: '/resume.pdf',
   lastUpdated: 'Month Year',
   ```
3. Place your photo at `public/assets/profile.jpg` and set `profileImage: '/assets/profile.jpg'`.
4. Place an intro video at `public/assets/intro.mp4` (or use a YouTube embed URL like `https://www.youtube.com/embed/VIDEO_ID`) and set `introVideo.videoUrl`.

### Enabling the Live Contact Form (Optional)

By default, the contact form validates inputs honestly and warns visitors that no email backend is configured—it **never** pretends to send messages.

To enable live email delivery with [Formspree](https://formspree.io):
1. Copy `.env.example` to a new file named `.env`.
2. Add your endpoint URL:
   ```env
   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id
   ```
3. Restart `npm run dev` (and add the same environment variable in Vercel/Netlify project settings).
4. **Never commit `.env` or private API keys to Git.**

---

## Using Git & GitHub from VS Code

1. In VS Code, click the **Source Control** icon on the left sidebar (or run commands in the integrated terminal).
2. Initialize Git and make your first commit:
   ```bash
   git init
   git add .
   git commit -m "Initial ECE engineering portfolio"
   ```
3. Create a new empty repository on [GitHub](https://github.com/new).
4. Connect and push from the VS Code terminal (replace `<your-username>` and `<repo-name>`):
   ```bash
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```

---

## Deploying to Vercel

1. Sign in to [Vercel](https://vercel.com) with your GitHub account.
2. Click **Add New → Project** and import your GitHub repository.
3. Vercel automatically detects **Vite**:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Optional: add `VITE_FORMSPREE_ENDPOINT` under **Environment Variables** if using the live contact form.
5. Click **Deploy**. The included `vercel.json` automatically handles React Router client-side routes so refreshing any page works cleanly.

---

## Deploying to Netlify

1. Import your GitHub repository in [Netlify](https://app.netlify.com).
2. Build command: `npm run build`, Publish directory: `dist`.
3. The included `netlify.toml` already configures SPA fallback redirects.

---

## Items Requiring Your Personal Information / Assets

- [ ] Replace `[Your Full Name]` and `monogram` initials in `src/data/profile.js`
- [ ] Confirm official degree title (`B.Tech` or `B.E.`) and school names in `src/data/education.js`
- [ ] Add verified responsibilities & dates for **Electromatrix Forum** in `src/data/experience.js`
- [ ] Add your profile photograph to `public/assets/`
- [ ] Add your resume PDF to `public/resume.pdf`
- [ ] Add optional introduction video URL/file
- [ ] Add real social URLs and set `enabled: true` in `src/data/socialLinks.js`
- [ ] Add verified certificates and achievements when earned
- [ ] Update project statuses, GitHub links, screenshots, and demo videos as you build them
- [ ] Configure `VITE_FORMSPREE_ENDPOINT` if you want the contact form to deliver emails live
