# 📤 GitHub Upload Guide

## Step-by-Step Instructions to Upload MarketLearn to GitHub

---

## 🔧 Prerequisites

### 1. Install Git (if not installed)

**Download Git for Windows:**
1. Visit: https://git-scm.com/download/win
2. Download the installer
3. Run the installer (use default settings)
4. Restart PowerShell/Command Prompt after installation

**Verify Installation:**
```bash
git --version
```

### 2. Create GitHub Account

If you don't have one:
1. Visit: https://github.com
2. Click "Sign up"
3. Follow the registration process

---

## 📋 Method 1: Using Git Command Line (Recommended)

### Step 1: Initialize Git Repository

Open PowerShell in your project folder and run:

```bash
# Navigate to project directory
cd C:\Users\sahil\marketing-courses

# Initialize git repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: MarketLearn - Marketing Courses Platform"
```

### Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `marketing-courses` (or your preferred name)
3. Description: "Full-stack Next.js marketing courses platform with MongoDB"
4. Choose: **Public** or **Private**
5. **DO NOT** initialize with README, .gitignore, or license
6. Click "Create repository"

### Step 3: Connect and Push

GitHub will show you commands. Use these:

```bash
# Add GitHub remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/marketing-courses.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

**If prompted for credentials:**
- Username: Your GitHub username
- Password: Use a **Personal Access Token** (not your password)

#### To Create Personal Access Token:
1. Go to: https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Name: "Marketing Courses Project"
4. Expiration: Choose duration
5. Select scopes: Check `repo` (full control)
6. Click "Generate token"
7. **Copy the token immediately** (you won't see it again!)
8. Use this token as your password when pushing

---

## 📋 Method 2: Using GitHub Desktop (Easier)

### Step 1: Install GitHub Desktop

1. Download: https://desktop.github.com/
2. Install and sign in with your GitHub account

### Step 2: Add Repository

1. Open GitHub Desktop
2. File → Add Local Repository
3. Choose: `C:\Users\sahil\marketing-courses`
4. If prompted "This is not a Git repository", click "Initialize Git Repository"

### Step 3: Publish to GitHub

1. Click "Publish repository" button
2. Name: `marketing-courses`
3. Description: "Full-stack Next.js marketing courses platform"
4. Choose Public or Private
5. Uncheck "Keep this code private" if you want it public
6. Click "Publish Repository"

Done! ✅

---

## 📋 Method 3: Upload via GitHub Web Interface

### Step 1: Create Repository

1. Go to https://github.com/new
2. Name: `marketing-courses`
3. Add description
4. Choose Public/Private
5. Click "Create repository"

### Step 2: Upload Files

1. Click "uploading an existing file"
2. Drag and drop your entire project folder
3. Or click "choose your files"
4. Add commit message: "Initial commit"
5. Click "Commit changes"

**Note:** This method has file size limits and is slower.

---

## 🔐 Important: Create .gitignore

Before uploading, create a `.gitignore` file to exclude sensitive files:

```bash
# Create .gitignore in PowerShell
@"
# Dependencies
node_modules/
/.pnp
.pnp.js

# Testing
/coverage

# Next.js
/.next/
/out/

# Production
/build

# Misc
.DS_Store
*.pem

# Debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Local env files
.env
.env*.local

# Vercel
.vercel

# TypeScript
*.tsbuildinfo
next-env.d.ts
"@ | Out-File -FilePath .gitignore -Encoding utf8
```

---

## ⚠️ Security Checklist

Before uploading, ensure:

### ✅ Remove Sensitive Data:

1. **Check .env.local:**
```bash
# Your .env.local should NOT contain real credentials
# Use environment variable names only:
MONGODB_URI=your_mongodb_connection_here
NEXTAUTH_SECRET=your_secret_here
```

2. **Add .env.local to .gitignore:**
```bash
echo ".env.local" >> .gitignore
```

3. **Create .env.example:**
```bash
@"
# MongoDB Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here
"@ | Out-File -FilePath .env.example -Encoding utf8
```

### ✅ What to Include:
- ✅ Source code
- ✅ Package.json
- ✅ README.md
- ✅ .env.example (template)
- ✅ Documentation files

### ❌ What NOT to Include:
- ❌ node_modules/
- ❌ .env.local (actual credentials)
- ❌ .next/ (build files)
- ❌ Personal API keys
- ❌ Database passwords

---

## 📝 Enhance Your README

Update your README.md with:

### Add Badges:
```markdown
![Next.js](https://img.shields.io/badge/Next.js-15.5-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green?logo=mongodb)
![Tailwind](https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwind-css)
```

### Add Setup Instructions:
```markdown
## Quick Start

1. Clone the repository:
\`\`\`bash
git clone https://github.com/YOUR_USERNAME/marketing-courses.git
cd marketing-courses
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Setup environment variables:
\`\`\`bash
cp .env.example .env.local
# Edit .env.local with your MongoDB credentials
\`\`\`

4. Seed database:
\`\`\`bash
npm run seed
\`\`\`

5. Run development server:
\`\`\`bash
npm run dev
\`\`\`

6. Open http://localhost:3000
```

---

## 🚀 After Uploading

### 1. Add Repository Description

On GitHub repository page:
- Click "About" gear icon
- Add description: "Full-stack Next.js platform for marketing courses with MongoDB, TypeScript, and Tailwind CSS"
- Add topics: `nextjs`, `typescript`, `mongodb`, `tailwindcss`, `education`, `courses`
- Save

### 2. Enable GitHub Pages (Optional)

If you want to deploy:
- Settings → Pages
- Source: Deploy from branch
- Branch: main
- Save

### 3. Add License

- Click "Add file" → "Create new file"
- Name: `LICENSE`
- Click "Choose a license template"
- Select MIT or your preferred license
- Commit

---

## 🔄 Future Updates

### To Push Changes:

```bash
# Stage all changes
git add .

# Commit with message
git commit -m "Your commit message here"

# Push to GitHub
git push origin main
```

### To Pull Changes:

```bash
git pull origin main
```

---

## 💡 Quick Commands Reference

```bash
# Check status
git status

# Add specific file
git add filename.js

# Add all files
git add .

# Commit with message
git commit -m "Your message"

# Push to GitHub
git push origin main

# Pull from GitHub
git pull origin main

# View commit history
git log --oneline

# Create new branch
git checkout -b feature-name

# Switch branches
git checkout main

# Merge branch
git merge feature-name
```

---

## 🆘 Troubleshooting

### Issue: "Git is not recognized"
**Solution:** Install Git and restart terminal

### Issue: "Authentication failed"
**Solution:** Use Personal Access Token instead of password

### Issue: "Large files"
**Solution:** Add to .gitignore and use Git LFS for files >100MB

### Issue: "Merge conflicts"
**Solution:** 
```bash
git pull origin main
# Resolve conflicts in files
git add .
git commit -m "Resolved merge conflicts"
git push origin main
```

---

## 📞 Need Help?

- GitHub Docs: https://docs.github.com
- Git Tutorial: https://git-scm.com/docs/gittutorial
- GitHub Learning Lab: https://lab.github.com

---

## ✅ Checklist Before Upload

- [ ] Git installed
- [ ] GitHub account created
- [ ] .gitignore file created
- [ ] .env.local added to .gitignore
- [ ] .env.example created (without real credentials)
- [ ] node_modules in .gitignore
- [ ] README.md updated
- [ ] All sensitive data removed
- [ ] Project builds successfully
- [ ] Tests pass (if any)

---

**Last Updated:** January 6, 2025  
**Project:** MarketLearn - Marketing Courses Platform  
**Ready to Upload:** ✅ YES
