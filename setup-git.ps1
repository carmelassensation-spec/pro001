# Run these commands in PowerShell from the project root to initialize and optionally push to GitHub

param(
    [string]
)

# ensure git is installed
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Error "Git is not installed. Please install Git from https://git-scm.com/downloads and rerun this script."
    exit 1
}

cd C:\Users\LOYAL\Downloads\b_0EUQpayH31d-1772638958047

git init

git add .
git commit -m "Initial commit"

if () {
    Write-Host "Adding remote origin  and pushing to main..."
    git remote add origin 
    git branch -M main
    git push -u origin main
} else {
    Write-Host "Local repo initialized. To push, run:
  git remote add origin <url>
  git branch -M main
  git push -u origin main"
}

Write-Host "Done."
