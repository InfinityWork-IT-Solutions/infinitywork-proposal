#!/bin/bash

echo "Building static site for AWS deployment..."

rm -rf dist/static
mkdir -p dist/static

echo "Running Vite build..."
npx vite build

echo "Moving build output..."
rm -rf dist/static
mv dist/public dist/static

if [ -f "dist/static/index.html" ]; then
  cp dist/static/index.html dist/static/404.html
  echo "Created 404.html for SPA routing"
fi

echo ""
echo "Static build complete!"
echo "Output: dist/static"
