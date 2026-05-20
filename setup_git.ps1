## PowerShell script to initialize git repository and push to GitHub
# Navigate to project root (ensure you are in the correct directory)
# cd "C:\Users\FIC\Documents\Antigravity 2603\08 suporte tecnico\app"

# Initialize git repository if not already initialized
if (-not (Test-Path -Path ".git")) {
    git init
    Write-Host "Initialized empty git repository."
}

# Add all files respecting .gitignore
git add .

# Create initial commit (only if there are staged changes)
$status = git status --porcelain
if ($status) {
    git commit -m "Initial commit"
    Write-Host "Created initial commit."
} else {
    Write-Host "No changes to commit."
}

# Set remote origin (replace with your repository URL)
$remoteUrl = "https://github.com/sziregamer-bit/tecnico.git"
# Check if remote already exists
$remoteExists = git remote get-url origin 2>$null
if (-not $remoteExists) {
    git remote add origin $remoteUrl
    Write-Host "Added remote origin: $remoteUrl"
} else {
    Write-Host "Remote origin already configured."
}

# Ensure the main branch is named 'main'
git branch -M main

# Push to GitHub (first push sets upstream)
git push -u origin main
