# AWS Static Site Deployment Guide

This guide explains how to deploy your InfinityWork proposal site to AWS S3 + CloudFront for free or very low cost hosting.

## Cost Breakdown (AWS Free Tier)

- **S3**: 5GB storage, 20,000 GET requests/month free
- **CloudFront**: 1TB data transfer, 10M requests/month free
- **After free tier**: ~$0.50-2/month for typical small site

## Prerequisites

1. AWS Account (free to create)
2. GitHub repository with your code
3. AWS CLI access credentials

## Step 1: Create S3 Bucket

1. Go to AWS Console > S3
2. Click "Create bucket"
3. Name it (e.g., `infinitywork-proposal-site`)
4. Uncheck "Block all public access" 
5. Enable "Static website hosting" in Properties
6. Set Index document: `index.html`
7. Set Error document: `404.html`

## Step 2: Set Bucket Policy

Add this bucket policy (replace `YOUR-BUCKET-NAME`):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::YOUR-BUCKET-NAME/*"
    }
  ]
}
```

## Step 3: Create IAM User for Deployments

1. Go to IAM > Users > Create user
2. Name: `github-actions-deploy`
3. Attach policy with these permissions:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:PutObject",
        "s3:GetObject",
        "s3:DeleteObject",
        "s3:ListBucket"
      ],
      "Resource": [
        "arn:aws:s3:::YOUR-BUCKET-NAME",
        "arn:aws:s3:::YOUR-BUCKET-NAME/*"
      ]
    },
    {
      "Effect": "Allow",
      "Action": "cloudfront:CreateInvalidation",
      "Resource": "arn:aws:cloudfront::YOUR-ACCOUNT-ID:distribution/YOUR-DISTRIBUTION-ID"
    }
  ]
}
```

Note: The CloudFront permission is only needed if you're using CloudFront. Replace `YOUR-ACCOUNT-ID` and `YOUR-DISTRIBUTION-ID` with your actual values.

4. Create access key and save the credentials

## Step 4: Configure GitHub Secrets

Go to your GitHub repo > Settings > Secrets and variables > Actions

Add these secrets:
- `AWS_ACCESS_KEY_ID` - Your IAM access key
- `AWS_SECRET_ACCESS_KEY` - Your IAM secret key
- `S3_BUCKET_NAME` - Your bucket name

Optional (if using CloudFront):
- `CLOUDFRONT_DISTRIBUTION_ID` - Your CloudFront distribution ID

## Step 5: (Optional) Set Up CloudFront

For HTTPS and better performance:

1. Go to CloudFront > Create distribution
2. Origin domain: Select your S3 bucket's website endpoint
3. Enable "Redirect HTTP to HTTPS"
4. Set default root object: `index.html`
5. Create custom error response for 403/404 → `/index.html` (for SPA routing)

## Step 6: Deploy

Push to the `main` branch and GitHub Actions will automatically:
1. Build the static site
2. Upload to S3
3. Invalidate CloudFront cache (if configured)

## Manual Build & Deploy

To build locally:
```bash
./build-static.sh
```

To deploy manually:
```bash
aws s3 sync dist/static s3://YOUR-BUCKET-NAME --delete
```

## Custom Domain (Optional)

1. Register domain in Route 53 (or use existing)
2. Request SSL certificate in ACM (must be in us-east-1 for CloudFront)
3. Add custom domain to CloudFront distribution
4. Create Route 53 alias record pointing to CloudFront

## Troubleshooting

**403 Forbidden**: Check bucket policy allows public read access
**404 on refresh**: Ensure 404.html exists and CloudFront error pages are configured
**Old content showing**: Invalidate CloudFront cache or wait for TTL to expire
