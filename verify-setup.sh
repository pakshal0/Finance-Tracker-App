#!/bin/bash

# FinTrack Setup Verification Script

echo "🔍 FinTrack Setup Verification"
echo "================================\n"

# Check Node.js
echo "✓ Checking Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "  Node.js: $NODE_VERSION"
else
    echo "  ✗ Node.js not found"
    exit 1
fi

# Check npm
echo "✓ Checking npm..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo "  npm: $NPM_VERSION"
else
    echo "  ✗ npm not found"
    exit 1
fi

# Check project structure
echo "\n✓ Checking project structure..."
if [ -f "package.json" ]; then
    echo "  ✓ package.json found"
else
    echo "  ✗ package.json not found"
    exit 1
fi

if [ -f "src/App.jsx" ]; then
    echo "  ✓ src/App.jsx found"
else
    echo "  ✗ src/App.jsx not found"
    exit 1
fi

if [ -f "src/App.css" ]; then
    echo "  ✓ src/App.css found"
else
    echo "  ✗ src/App.css not found"
    exit 1
fi

if [ -f "src/main.jsx" ]; then
    echo "  ✓ src/main.jsx found"
else
    echo "  ✗ src/main.jsx not found"
    exit 1
fi

if [ -f "index.html" ]; then
    echo "  ✓ index.html found"
else
    echo "  ✗ index.html not found"
    exit 1
fi

# Check dependencies
echo "\n✓ Checking dependencies..."
if [ -d "node_modules" ]; then
    echo "  ✓ node_modules directory found"
    
    # Check key dependencies
    if [ -d "node_modules/react" ]; then
        echo "  ✓ React installed"
    fi
    
    if [ -d "node_modules/react-dom" ]; then
        echo "  ✓ React DOM installed"
    fi
    
    if [ -d "node_modules/recharts" ]; then
        echo "  ✓ Recharts installed"
    fi
    
    if [ -d "node_modules/vite" ]; then
        echo "  ✓ Vite installed"
    fi
else
    echo "  ✗ node_modules not found. Run: npm install"
    exit 1
fi

# Check vite config
echo "\n✓ Checking Vite configuration..."
if [ -f "vite.config.js" ]; then
    echo "  ✓ vite.config.js found"
else
    echo "  ✗ vite.config.js not found"
    exit 1
fi

echo "\n================================"
echo "✅ All checks passed!"
echo "\n📝 Next steps:"
echo "   1. npm run dev    - Start development server"
echo "   2. Open http://localhost:5173 in your browser"
echo "   3. Start tracking your finances!"
echo ""
