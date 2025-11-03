@echo off
echo Installing winston-daily-rotate-file package...
npm install winston-daily-rotate-file --save
echo.
echo Installation complete. The logger is now ready to use with log rotation.
echo.
echo You can test the logger by running:
echo node test-logger.js
echo.
pause