# Setup Guide

## Prerequisites

You need Node.js installed on your system. Here are the installation options:

### Option 1: Install Node.js via Official Website (Recommended)
1. Visit [https://nodejs.org/](https://nodejs.org/)
2. Download the LTS (Long Term Support) version
3. Run the installer and follow the prompts
4. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### Option 2: Install via Homebrew
If you have Homebrew installed:
```bash
brew install node
```

### Option 3: Install via NVM (Node Version Manager)
```bash
# Install NVM
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Close and reopen terminal, then install Node.js
nvm install --lts
nvm use --lts
```

## Project Setup

Once Node.js is installed:

1. **Install Dependencies**
   ```bash
   cd /Users/lap16299/Documents/code/KPI-metrics-visualization
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   - The terminal will show a URL (typically `http://localhost:5173`)
   - Open that URL in your web browser

4. **Build for Production** (optional)
   ```bash
   npm run build
   npm run preview
   ```

## Troubleshooting

### If you see "command not found: npm"
- Node.js is not installed or not in your PATH
- Follow one of the installation methods above
- Restart your terminal after installation

### If port 5173 is already in use
- Vite will automatically try the next available port
- Check the terminal output for the actual URL

### TypeScript/Lint Errors in IDE
- These will resolve automatically after running `npm install`
- The IDE needs the dependencies to provide proper IntelliSense

## Next Steps

After setup:
1. Click the "About" button to learn how to use the tool
2. Explore the metric tree by clicking on nodes
3. Customize metrics in `src/data/metricsData.ts` if needed

Enjoy visualizing your KPIs!
