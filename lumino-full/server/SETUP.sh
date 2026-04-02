#!/bin/bash
echo ""
echo " Lumino Press Server - Clean Install"
echo " ====================================="

# Remove old node_modules
if [ -d "node_modules" ]; then
  echo " Removing old node_modules..."
  rm -rf node_modules
fi

[ -f package-lock.json ] && rm package-lock.json

echo " Installing packages..."
npm install

echo " Seeding database..."
npm run seed

echo ""
echo " ====================================="
echo "  Done! Run:  npm run dev"
echo " ====================================="
