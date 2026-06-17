@echo off
:: Script para conectar e publicar o repositório local no GitHub

echo ====================================================
echo Configurando repositorio remoto do GitHub...
echo ====================================================
echo.

:: Solicita a URL do repositorio remoto
set /p giturl="Insira a URL do seu repositorio do GitHub (ex: https://github.com/HanaRafaelle11/nome-do-repo.git): "

if "%giturl%"=="" (
    echo.
    echo A URL nao pode ser vazia. Encerrando script.
    pause
    exit /b
)

:: Adiciona o repositorio remoto
git remote add origin %giturl% 2>nul
if %errorlevel% neq 0 (
    echo O remote 'origin' ja existe. Atualizando a URL...
    git remote set-url origin %giturl%
)

echo.
echo ====================================================
echo Fazendo push dos arquivos para a branch 'main'...
echo ====================================================
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo ====================================================
    echo Repositorio publicado com sucesso no GitHub!
    echo ====================================================
) else (
    echo.
    echo ====================================================
    echo Houve um erro ao enviar para o GitHub.
    echo Certifique-se de que o repositorio remoto no GitHub
    echo foi criado no site e esta atualmente vazio.
    echo ====================================================
)

pause
