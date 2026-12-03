@echo off
title AquaCoreControl - Essai de design local
cd /d "%~dp0"
echo Proposition locale : http://127.0.0.1:5182/
echo Si elle est deja ouverte, utilisez simplement cette adresse.
echo Aucun deploiement officiel. Envoi du formulaire desactive pour cet essai.
set "VITE_AQUACORE_API_URL=http://127.0.0.1:9"
call npm run dev -- --host 127.0.0.1 --port 5182 --strictPort
pause
