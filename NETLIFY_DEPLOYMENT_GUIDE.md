# Netlify Deployment Guide

This guide explains how to deploy your InfinityWork proposal site to Netlify using GitHub Actions.

## Prerequisites

1. Netlify account (free to create at [netlify.com](https://www.netlify.com))
2. GitHub repository with your code
3. Netlify site created (or you can create it during setup)

## Step 1: Create a Netlify Site

1. Go to [Netlify Dashboard](https://app.netlify.com)
2. Click "Add new site" > "Import an existing project"
3. Choose "GitHub" and select your repository
4. **Don't configure build settings yet** - we'll use GitHub Actions instead
5. Note your **Site ID** (found in Site settings > General > Site details)

Alternatively, you can create a site via CLI:
```bash
netlify sites:create --name infinitywork-proposal
```

## Step 2: Get Netlify API Token

1. Go to [Netlify User Settings](https://app.netlify.com/user/applications)
2. Click "New access token"
3. Give it a name (e.g., "GitHub Actions Deploy")
4. Copy the token (you'll only see it once!)

## Step 3: Configure GitHub Secrets

Go to your GitHub repo > Settings > Secrets and variables > Actions

Add these secrets:
- `NETLIFY_AUTH_TOKEN` - Your Netlify API token from Step 2
- `NETLIFY_SITE_ID` - Your Netlify site ID from Step 1

## Step 4: Configure Netlify Site Settings (Optional)

If you want to configure redirects, headers, or other settings:

1. Create a `netlify.toml` file in your project root (optional)
2. Example configuration:

```toml
[build]
  publish = "dist/static"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

This handles SPA routing (redirects all routes to index.html for client-side routing).

## Step 5: Deploy

Push to the `main` branch and GitHub Actions will automatically:
1. Build the static site
2. Deploy to Netlify production

You can also manually trigger the workflow:
1. Go to Actions tab in GitHub
2. Select "Deploy to Netlify"
3. Click "Run workflow"

## Custom Domain (Optional)

1. Go to Netlify Dashboard > Site settings > Domain management
2. Click "Add custom domain"
3. Follow the instructions to configure DNS

Netlify provides free SSL certificates automatically!

## Build Output

The workflow builds your site to `dist/static/` and deploys that directory to Netlify.

## Troubleshooting

**Build fails**: Check that `build-static.sh` has execute permissions and Node.js version matches
**Deploy fails**: Verify your `NETLIFY_AUTH_TOKEN` and `NETLIFY_SITE_ID` secrets are correct
**404 on refresh**: Add the redirect rule in `netlify.toml` (see Step 4)
**Old content showing**: Netlify automatically invalidates cache on new deployments

## Manual Deployment

To deploy manually using Netlify CLI:

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Build
./build-static.sh

# Deploy
netlify deploy --dir=dist/static --prod
```

