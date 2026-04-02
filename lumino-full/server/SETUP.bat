@echo off
echo.
echo  Lumino Press Server - Clean Install
echo  =====================================
echo.

:: Delete old node_modules if it exists
if exist "node_modules" (
    echo  Removing old node_modules...
    rmdir /s /q node_modules
    echo  Done.
)

:: Delete package-lock if it exists
if exist "package-lock.json" (
    del /q package-lock.json
)

echo.
echo  Installing packages (zero native dependencies)...
call npm install

echo.
echo  Seeding database with default content...
call npm run seed

echo.
echo  =============================================
echo   Setup complete! Start server with:
echo   npm run dev
echo  =============================================
echo.
pause
