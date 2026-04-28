# FinSight Legal — BNSS s.144 Maintenance Calculator

> **AI-powered maintenance calculator for Indian family law advocates**  
> Powered by Claude (Anthropic) · Section 144 BNSS / Section 125 CrPC

---

## 🚀 Live Demo

Deploy to GitHub Pages in 3 minutes — see setup instructions below.

---

## ✨ Features

| Tool | Description |
|------|-------------|
| ⚖️ **Maintenance Calculator** | Corpus-backed interim & permanent maintenance estimate with factor analysis, comparable precedents, and 3-paragraph reasoning |
| 📄 **Document Analyser** | Extracts declared vs actual income, flags inconsistencies, classifies standard of living — ready to quote in proceedings |
| 📋 **Affidavit Drafter** | Drafts complete financial disclosure affidavit in SC-mandated *Rajnesh v. Neha* (2020) format |
| 🔀 **Scenario Simulator** | What-if analysis: recomputes range when any factor changes, with evidence requirements |
| 📑 **Settlement Brief** | Neutral 2-page brief for mediation, Lok Adalat, or consent order proceedings |

---

## 📦 Files

```
index.html          ← Main application (single file)
corpus-sample.js    ← Sample corpus (10 cases) — replace with your data
README.md           ← This file
```

---

## 🔧 Setup — Inject Your Corpus

The app uses a corpus placeholder `CASES_JSON_PLACEHOLDER` in `index.html`.

### Option A — Replace the placeholder directly (recommended for GitHub Pages)

1. Open `index.html` in a text editor
2. Find this line:
   ```js
   const CORPUS = CASES_JSON_PLACEHOLDER;
   ```
3. Replace `CASES_JSON_PLACEHOLDER` with your corpus object:
   ```js
   const CORPUS = {
     "cases": [
       {
         "name": "Rajnesh v. Neha",
         "year": 2020,
         "court": "Supreme Court of India",
         "applicant_type": "Wife",
         "respondent_monthly_income": 120000,
         "applicant_monthly_income": 0,
         "marriage_duration_yrs": 10,
         "children": 2,
         "custody": "With Applicant",
         "standard_of_living": "Upper Middle",
         "career_sacrifice": "Yes",
         "income_concealment": "No",
         "separation_duration": "3–5 years",
         "income_ratio": "N/A",
         "interim_maintenance_monthly": 30000,
         "permanent_maintenance_monthly": 28000,
         "maintenance_pct_of_respondent_income": 25
       }
       // ... more cases
     ]
   };
   ```

See `corpus-sample.js` for the full field reference and 10 sample cases.

### Corpus Case Fields

| Field | Type | Description |
|-------|------|-------------|
| `name` | string | Case citation |
| `year` | number | Year of judgment |
| `court` | string | Court name |
| `applicant_type` | string | Wife / Child / Aged Parent / Other |
| `respondent_monthly_income` | number | ₹/month (declared) |
| `applicant_monthly_income` | number | ₹/month (0 if unemployed) |
| `marriage_duration_yrs` | number | Years (null if not applicable) |
| `children` | number | Number of minor children |
| `custody` | string | With Applicant / With Respondent / Shared / NA |
| `standard_of_living` | string | Lower Middle / Middle / Upper Middle / Affluent / HNW |
| `career_sacrifice` | string | Yes / No |
| `income_concealment` | string | Yes / No |
| `separation_duration` | string | Duration label |
| `income_ratio` | string | e.g. "3:1" |
| `interim_maintenance_monthly` | number | ₹/month awarded |
| `permanent_maintenance_monthly` | number | ₹/month (null if not awarded) |
| `maintenance_pct_of_respondent_income` | number | Percentage |

---

## 🌐 Deploy to GitHub Pages (3 minutes)

### Step 1 — Create repository

```bash
# Create a new GitHub repo called finsight-legal (or any name)
# Then clone it locally:
git clone https://github.com/YOUR_USERNAME/finsight-legal.git
cd finsight-legal
```

### Step 2 — Add files

```bash
# Copy index.html (with your corpus injected) into the repo folder
cp /path/to/index.html .
cp /path/to/corpus-sample.js .   # optional reference
cp /path/to/README.md .

git add .
git commit -m "Initial deploy: FinSight Legal BNSS s.144 Calculator"
git push origin main
```

### Step 3 — Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under **Source**, select **Deploy from a branch**
4. Branch: `main` · Folder: `/ (root)`
5. Click **Save**

Your app will be live at:  
`https://YOUR_USERNAME.github.io/finsight-legal/`

(Takes 1–2 minutes to propagate after first deploy)

---

## 🔑 Using the App

1. Open the live URL
2. Enter your **Anthropic API key** in the sidebar (starts with `sk-ant-`)
   - Get one at [console.anthropic.com](https://console.anthropic.com)
   - The key is used client-side only — never stored or transmitted to any server except Anthropic's API
3. Navigate between the 5 tools using the sidebar
4. The Maintenance Calculator is the starting point — run it first, then paste outputs into other tools

---

## 🔒 Security & Privacy

- **No backend** — this is a pure static HTML app
- **API key** is stored only in the browser input field and sent directly to `api.anthropic.com`
- **No analytics, no tracking, no data collection**
- Suitable for deployment on any static host (GitHub Pages, Netlify, Vercel, etc.)

---

## ⚖️ Legal Disclaimer

FinSight Legal is AI-generated decision-support for qualified advocates. All figures are indicative and based on reported precedents. This tool does not constitute legal advice. The advocate is solely responsible for all advice given to clients. Always verify precedents independently before relying on them in court proceedings.

---

## 📐 Design System

Built with a custom legal-tech design system:
- **Fonts**: Playfair Display · DM Sans · DM Mono (Google Fonts)
- **Palette**: Navy `#0f1f3d` · Gold `#b5893a` · Parchment `#f5efe3`
- **Model**: `claude-sonnet-4-6` (Anthropic)
- **Law**: Section 144 BNSS 2023 (successor to Section 125 CrPC)

---

*Built for Indian family law advocates · Section 144 BNSS / Section 125 CrPC*
