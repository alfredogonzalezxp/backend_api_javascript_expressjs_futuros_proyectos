# PowerShell API Test script

# Server Settings
$BaseUrl = "http://localhost:3000/api"
$ContentType = "application/json"

# Test Data
$TestUser = @{
    name     = "Test User"
    email    = "test@example.com"
    password = "password123"
} | ConvertTo-Json

$LoginData = @{
    email    = "test@example.com"
    password = "password123"
} | ConvertTo-Json

Write-Host "--- STARTING API TESTS ---" -ForegroundColor Cyan

# 1. Test Health Check
Write-Host "`n[1] Testing Health Check..."
try {
    $response = Invoke-RestMethod -Uri "$BaseUrl/health" -Method Get
    Write-Host "Success: $($response.message)" -ForegroundColor Green
} catch {
    Write-Host "Failed: $($_.Exception.Message)" -ForegroundColor Red
}

# 2. Test User Registration
Write-Host "`n[2] Testing User Registration..."
try {
    $response = Invoke-RestMethod -Uri "$BaseUrl/users/register" -Method Post -Body $TestUser -ContentType $ContentType
    Write-Host "Success: $($response.message)" -ForegroundColor Green
} catch {
    # If user already exists, it might fail, which is fine for repeated tests
    Write-Host "Registration status: $($_.Exception.Message)" -ForegroundColor Yellow
}

# 3. Test User Login
Write-Host "`n[3] Testing User Login..."
$Token = ""
try {
    $response = Invoke-RestMethod -Uri "$BaseUrl/users/login" -Method Post -Body $LoginData -ContentType $ContentType
    $Token = $response.data.token
    Write-Host "Success: Login successful. Token received." -ForegroundColor Green
} catch {
    Write-Host "Failed: $($_.Exception.Message)" -ForegroundColor Red
}

# 4. Test Protected Route (Profile)
if ($Token) {
    Write-Host "`n[4] Testing Protected Profile Route..."
    $Headers = @{ Authorization = "Bearer $Token" }
    try {
        $response = Invoke-RestMethod -Uri "$BaseUrl/users/profile" -Method Get -Headers $Headers
        Write-Host "Success: Profile retrieved for $($response.data.email)" -ForegroundColor Green
    } catch {
        Write-Host "Failed: $($_.Exception.Message)" -ForegroundColor Red
    }

    # 5. Test Get All Users (should FAIL with 403 for regular user)
    Write-Host "`n[5] Testing Get All Users as Regular User (should be Forbidden)..."
    try {
        $response = Invoke-RestMethod -Uri "$BaseUrl/users/get-all-users" -Method Get -Headers $Headers
        Write-Host "Unexpected: Regular user was able to get all users!" -ForegroundColor Yellow
    } catch {
        if ($_.Exception.Response.StatusCode -eq 403) {
            Write-Host "Success: Correctly returned 403 Forbidden for non-Admin user." -ForegroundColor Green
        } else {
            Write-Host "Failed: $($_.Exception.Message)" -ForegroundColor Red
        }
    }
} else {
    Write-Host "`n[4-5] Skipping Protected Tests: No token received from login." -ForegroundColor Yellow
}

# 6. Test Admin Login & Get All Users
Write-Host "`n[6] Testing Admin Login..."
$AdminLogin = @{
    email    = "admin@system.com"
    password = "Admin123!"
} | ConvertTo-Json

$AdminToken = ""
try {
    $response = Invoke-RestMethod -Uri "$BaseUrl/users/login" -Method Post -Body $AdminLogin -ContentType $ContentType
    $AdminToken = $response.data.token
    Write-Host "Success: Admin login successful. Token received." -ForegroundColor Green
} catch {
    Write-Host "Failed: $($_.Exception.Message)" -ForegroundColor Red
}

if ($AdminToken) {
    Write-Host "`n[7] Testing Get All Users as Admin..."
    $AdminHeaders = @{ Authorization = "Bearer $AdminToken" }
    try {
        $response = Invoke-RestMethod -Uri "$BaseUrl/users/get-all-users" -Method Get -Headers $AdminHeaders
        Write-Host "Success: $($response.data.Count) users retrieved." -ForegroundColor Green

        Write-Host "`n--- User List ---" -ForegroundColor White
        foreach ($user in $response.data) {
            Write-Host "- ID: $($user.id) | Name: $($user.nombre) | Email: $($user.email) | Role: $($user.rol)"
        }
        Write-Host "-----------------`n"
    } catch {
        Write-Host "Failed: $($_.Exception.Message)" -ForegroundColor Red
    }
} else {
    Write-Host "`n[7] Skipping Admin Get All Users: No admin token received." -ForegroundColor Yellow
}

# 8. Test 404 Not Found
Write-Host "`n[8] Testing Not Found Route..."
try {
    Invoke-RestMethod -Uri "$BaseUrl/invalid-route" -Method Get
} catch {
    if ($_.Exception.Response.StatusCode -eq 404) {
        Write-Host "Success: Correctly returned 404 Not Found." -ForegroundColor Green
    } else {
        Write-Host "Unexpected status: $($_.Exception.Message)" -ForegroundColor Yellow
    }
}

Write-Host "`n--- TESTS COMPLETED ---" -ForegroundColor Cyan

