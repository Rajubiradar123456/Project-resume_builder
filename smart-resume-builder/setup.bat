@echo off
echo Setting up Smart Resume Builder...
echo.

echo Installing backend dependencies...
cd server
call npm install
if %errorlevel% neq 0 (
    echo Backend installation failed!
    pause
    exit /b 1
)

echo.
echo Installing frontend dependencies...
cd ..\client
call npm install
if %errorlevel% neq 0 (
    echo Frontend installation failed!
    pause
    exit /b 1
)

echo.
echo Setup completed successfully!
echo.
echo To start the application:
echo 1. Start MongoDB service
echo 2. Google API key is already configured in server/.env
echo 3. Run 'npm run dev' in the server folder
echo 4. Run 'npm start' in the client folder
echo.
pause