# Check if git is initialized
if (!(Test-Path .git)) {
    $init = Read-Host "Repository not initialized. Initialize now? (y/n)"
    if ($init -eq 'y') {
        git init
    } else {
        Write-Host "Error: Not a git repository." -ForegroundColor Red
        exit 1
    }
}

# Add all changes
Write-Host "Adding changes..." -ForegroundColor Cyan
git add .

# Check if there are changes to commit
$status = git status --porcelain
if ([string]::IsNullOrWhiteSpace($status)) {
    Write-Host "No changes to commit." -ForegroundColor Yellow
    exit 0
}

# Prompt for commit message
$commitMessage = Read-Host "Enter commit message"
if ([string]::IsNullOrWhiteSpace($commitMessage)) {
    Write-Host "Commit message cannot be empty." -ForegroundColor Red
    exit 1
}

# Commit changes
Write-Host "Committing changes..." -ForegroundColor Cyan
git commit -m "$commitMessage"

# Check for remote
$remotes = git remote
if ([string]::IsNullOrWhiteSpace($remotes)) {
    $remoteUrl = Read-Host "No remote found. Enter remote URL to add origin (or press enter to skip push)"
    if (![string]::IsNullOrWhiteSpace($remoteUrl)) {
        git remote add origin $remoteUrl
        # Push changes
        Write-Host "Pushing changes..." -ForegroundColor Cyan
        git push -u origin master
    } else {
        Write-Host "Skipping push." -ForegroundColor Yellow
    }
} else {
    # Push changes
    Write-Host "Pushing changes..." -ForegroundColor Cyan
    git push
}

Write-Host "Done!" -ForegroundColor Green
