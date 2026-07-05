@echo off
cd /d "%~dp0"
"C:\Program Files\nodejs\node.exe" --experimental-sqlite "%~dp0server.mjs"
