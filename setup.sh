#!/bin/bash

echo "Setting up Algebra Solver..."
echo

echo "Installing root dependencies..."
npm install

echo
echo "Installing server dependencies..."
cd server
npm install
cd ..

echo
echo "Installing client dependencies..."
cd client
npm install
cd ..

echo
echo "Setup complete!"
echo
echo "To start the application, run:"
echo "  npm run dev"
echo
echo "This will start both the backend (port 5000) and frontend (port 3000)"
echo
