@echo off
chcp 65001 >nul
title Trading Signals App

echo ========================================
echo   Trading Signals App - Запуск
echo ========================================
echo.

REM Проверка наличия Node.js
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ОШИБКА] Node.js не установлен!
    echo Пожалуйста, установите Node.js с https://nodejs.org/
    pause
    exit /b 1
)

echo [✓] Node.js найден
node --version
echo.

REM Проверка наличия node_modules
if not exist "node_modules" (
    echo [*] Установка зависимостей...
    echo.
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo [ОШИБКА] Не удалось установить зависимости!
        pause
        exit /b 1
    )
    echo.
    echo [✓] Зависимости установлены
    echo.
) else (
    echo [✓] Зависимости уже установлены
    echo.
)

echo [*] Запуск приложения...
echo.
echo Приложение будет доступно по адресу: http://localhost:5173
echo.
echo Для остановки нажмите Ctrl+C
echo.

call npm run dev

pause

