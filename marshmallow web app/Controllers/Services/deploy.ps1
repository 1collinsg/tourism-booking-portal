# Marshmallow Tours Client Portal Deployment Script
# Run from Visual Studio Developer PowerShell

Write-Host "🚀 Deploying Marshmallow Tours Client Portal..." -ForegroundColor Green

# Restore NuGet packages
dotnet restore

# Build the solution
dotnet build --configuration Release

# Run database migrations
Write-Host "📊 Applying database migrations..." -ForegroundColor Yellow
# Add your migration command here

# Publish backend
dotnet publish .\Server\ -c Release -o .\publish\

Write-Host "✅ Deployment package ready in .\publish\" -ForegroundColor Green
Write-Host "📁 Frontend build needed: npm run build in Client directory" -ForegroundColor Yellow