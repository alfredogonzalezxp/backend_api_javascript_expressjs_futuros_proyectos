# API TEST SCRIPT (TypeScript Version)
# This script tests the Health, Register, and Login endpoints of the TS API.

$baseUrl = "http://localhost:3000/api"
$randomNum = Get-Random -Minimum 1000 -Maximum 9999
$testUser = @{
    nombre = "TS User $randomNum"
    email = "ts$randomNum@example.com"
    password = "Password123!"
    rol = "User"
}

Write-Host "`n--- 1. Testing Health Check (TS API) ---" -ForegroundColor Cyan
try {
    $health = Invoke-RestMethod -Uri "$baseUrl/health" -Method Get
    Write-Host "Status: $($health.statusCode)" -ForegroundColor Green
    Write-Host "Message: $($health.message)"
} catch {
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host "`n--- 2. Testing User Registration (TS API) ---" -ForegroundColor Cyan
try {
    $regResponse = Invoke-RestMethod -Uri "$baseUrl/users/register" -Method Post -Body ($testUser | ConvertTo-Json) -ContentType "application/json"
    Write-Host "Status: $($regResponse.statusCode)" -ForegroundColor Green
    Write-Host "Message: $($regResponse.message)"
    Write-Host "User ID: $($regResponse.data.id)"
} catch {
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host "`n--- 3. Testing User Login (TS API) ---" -ForegroundColor Cyan
try {
    $loginData = @{
        email = $testUser.email
        password = $testUser.password
    }
    $loginResponse = Invoke-RestMethod -Uri "$baseUrl/users/login" -Method Post -Body ($loginData | ConvertTo-Json) -ContentType "application/json"
    
    if ($loginResponse.success) {
        $token = $loginResponse.data.token
        Write-Host "Status: $($loginResponse.statusCode)" -ForegroundColor Green
        Write-Host "Message: $($loginResponse.message)"
        Write-Host "Token: $token (Truncated: $($token.Substring(0, 20))...)"
        
        # Save token for future use if needed
        $token | Out-File -FilePath "$PSScriptRoot/last_token_ts.txt"
        Write-Host "`n[TIP] Token saved to last_token_ts.txt" -ForegroundColor Yellow
    }
} catch {
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host "`n--- TS API Tests Completed ---`n" -ForegroundColor Cyan
