# JSON Studio 🚀

JSON Studio is a professional, client-side React web application designed to validate, format (beautify), minify (compact), and export raw JSON strings. It is built using modern dark-mode aesthetics, custom regex-based syntax highlighting, synchronized editor line gutters, and detailed syntax error indicators.

Built for **Digital Heroes** by **Mohd Riyaz** (mohdriyaz8209@gmail.com).

## Key Features

1. **Dual Pane Workspace**: A responsive two-column grid showing raw inputs and highlighted outputs side-by-side on desktop, stacking cleanly on mobile.
2. **Synchronized Line Numbers**: An IDE-like custom text area featuring left-side line numbers that scroll in perfect sync with the editor viewport.
3. **Regex-Based Syntax Highlighting**: Automatically parses formatted JSON output into color-coded tokens (keys, strings, numbers, booleans, and null values) with high-contrast, eye-safe styling.
4. **Detailed Error Positioning**: Highlights the exact line, column, and position of JSON parsing errors. Displays an inline code preview with a pointer (`^`) highlighting the invalid token.
5. **Drag and Drop / File Loading**: Allows users to drag and drop `.json` or `.txt` files directly onto the editor, or use the file picker icon to load text.
6. **Workspace Preloads**: Includes a dropdown selector containing sample JSON payloads (User Profile, System Config, and User Database Array) for instant testing.
7. **Action Toolbar**:
   - **Format JSON**: Pretty prints JSON using clean 2-space indentation.
   - **Minify JSON**: Removes all whitespace and wraps the JSON payload into a single line.
   - **Validate JSON**: Checks structural integrity and returns validation success or detailed inline error banners.
   - **Clear**: Wipes the input/output panes and resets validation states.
8. **Export Options**: Copy output values to the clipboard or download output payloads directly as a `.json` file.
9. **Payload Statistics**: Real-time display of character size (bytes or KB), line numbers, and compression ratio indicators (e.g. `Saved 45%` of the original payload size).
10. **Toast Notifications**: Interactive slide-in notifications tracking execution status (copied, loaded, validation status, etc.).

---

## Project Structure

```text
json-formatter/
├── public/
│   └── favicon.svg         # Tab browser icon
├── src/
│   ├── assets/             # Vector icons and images
│   ├── components/
│   │   ├── EditorPane.jsx  # Sync-scrolled code text area and sample loader
│   │   ├── Header.jsx      # Brand bar with Mohd Riyaz details & Digital Heroes CTA
│   │   ├── Toast.jsx       # Floating temporary banner notifications
│   │   └── ViewerPane.jsx  # Syntax-highlighted output container with export features
│   ├── utils/
│   │   └── jsonUtils.js    # Formatting, minifying, validation, and regex highlighters
│   ├── App.css             # Cleared placeholder stylesheet
│   ├── App.jsx             # Top-level state coordinator
│   ├── index.css           # Core styling system, variables, layouts, and highlight classes
│   └── main.jsx            # React root entry point
├── eslint.config.js        # Lint configuration
├── index.html              # Entry HTML with SEO metadata
├── package.json            # Dependencies and scripts (React 19 + Vite 8 + Lucide)
├── vercel.json             # Vercel deployment routing and configuration
└── README.md               # Documentation
```

---

## Installation & Setup

To run JSON Studio locally, make sure you have [Node.js](https://nodejs.org/) installed, and follow these steps:

### 1. Install Dependencies
Navigate to the root directory and install packages using your package manager:
```bash
npm install
```

### 2. Run Local Development Server
Launch the local dev environment at [http://localhost:5173/](http://localhost:5173/):
```bash
npm run dev
```

### 3. Build for Production
Bundle the production-ready assets into the `dist/` directory:
```bash
npm run build
```

---

## Deployment on Vercel

The repository contains a custom [vercel.json](vercel.json) script designed for seamless single-page application routing. You can deploy it using any of the following methods:

### Method A: Using the Vercel Git Integration (Recommended)
1. Push your code to a GitHub, GitLab, or Bitbucket repository.
2. Sign in to the [Vercel Dashboard](https://vercel.com).
3. Click **New Project** and import your Git repository.
4. Vercel will auto-detect Vite as the framework. Keep the default build settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**. Your app is live within seconds!

### Method B: Using Vercel CLI
If you have the [Vercel CLI](https://vercel.com/cli) installed globally:
```bash
# Login to Vercel
vercel login

# Initialize deployment
vercel
```
Press `Enter` to accept all defaults. Vercel will read the `vercel.json` config and deploy the project.

---

## Digital Heroes Integration Details

The following assets and links are integrated into the header bar and footer in accordance with project mandates:
* **Developer Name**: Mohd Riyaz (visible under `MR` avatar profile cards)
* **Developer Email**: mohdriyaz8209@gmail.com
* **Official Redirect CTA**: The gradient button labeled **Built for Digital Heroes** uses an external link directing to [https://digitalheroesco.com](https://digitalheroesco.com) opening in a new browser tab.
