@echo off
echo Setting up Algebra Solver...
echo.

echo Installing root dependencies...
call npm install

echo.
echo Installing server dependencies...
cd server
call npm install
cd ..

echo.
echo Installing client dependencies...
cd client
call npm install
cd ..

echo.
echo Setup complete! 
echo.
echo To start the application, run:
echo   npm run dev
echo.
echo This will start both the backend (port 5000) and frontend (port 3000)
echo.
pause
