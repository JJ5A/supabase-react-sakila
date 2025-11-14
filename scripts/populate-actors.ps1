#!/usr/bin/env pwsh

# Script para poblar la tabla actor en Supabase local
$headers = @{
    "apikey" = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyAgCiAgICAicm9sZSI6ICJhbm9uIiwKICAgICJpc3MiOiAic3VwYWJhc2UtZGVtbyIsCiAgICAiaWF0IjogMTY0MTc2OTIwMCwKICAgICJleHAiOiAxNzk5NTM1NjAwCn0.dc_X5iR_VP_qT0zsiyj_I_OZ2T9FtRU2BBNWN8Bu4GE"
    "Authorization" = "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyAgCiAgICAicm9sZSI6ICJhbm9uIiwKICAgICJpc3MiOiAic3VwYWJhc2UtZGVtbyIsCiAgICAiaWF0IjogMTY0MTc2OTIwMCwKICAgICJleHAiOiAxNzk5NTM1NjAwCn0.dc_X5iR_VP_qT0zsiyj_I_OZ2T9FtRU2BBNWN8Bu4GE"
    "Content-Type" = "application/json"
    "Prefer" = "return=representation"
}

$actors = @(
    @{ first_name = "Leonardo"; last_name = "DiCaprio" },
    @{ first_name = "Meryl"; last_name = "Streep" },
    @{ first_name = "Robert"; last_name = "De Niro" },
    @{ first_name = "Scarlett"; last_name = "Johansson" },
    @{ first_name = "Morgan"; last_name = "Freeman" },
    @{ first_name = "Natalie"; last_name = "Portman" },
    @{ first_name = "Brad"; last_name = "Pitt" },
    @{ first_name = "Angelina"; last_name = "Jolie" },
    @{ first_name = "Tom"; last_name = "Hanks" },
    @{ first_name = "Jennifer"; last_name = "Lawrence" },
    @{ first_name = "Will"; last_name = "Smith" },
    @{ first_name = "Emma"; last_name = "Stone" },
    @{ first_name = "Ryan"; last_name = "Gosling" },
    @{ first_name = "Sandra"; last_name = "Bullock" },
    @{ first_name = "Denzel"; last_name = "Washington" }
)

Write-Host "🎬 Insertando actores en Supabase local..." -ForegroundColor Green

$jsonBody = $actors | ConvertTo-Json -Depth 2

try {
    $response = Invoke-WebRequest -Uri "http://localhost:8000/rest/v1/actor" -Method POST -Headers $headers -Body $jsonBody
    
    if ($response.StatusCode -eq 201) {
        Write-Host "✅ Actores insertados exitosamente!" -ForegroundColor Green
        $inserted = [System.Text.Encoding]::UTF8.GetString($response.Content) | ConvertFrom-Json
        Write-Host "📊 Total de actores insertados: $($inserted.Count)" -ForegroundColor Cyan
        
        $inserted | ForEach-Object {
            Write-Host "   - $($_.first_name) $($_.last_name) (ID: $($_.actor_id))" -ForegroundColor White
        }
    } else {
        Write-Host "⚠️  Respuesta inesperada: $($response.StatusCode)" -ForegroundColor Yellow
    }
} catch {
    Write-Host "❌ Error al insertar actores: $($_.Exception.Message)" -ForegroundColor Red
    
    if ($_.Exception.Response) {
        $errorResponse = $_.Exception.Response.GetResponseStream()
        $reader = New-Object System.IO.StreamReader($errorResponse)
        $errorBody = $reader.ReadToEnd()
        Write-Host "Detalle del error: $errorBody" -ForegroundColor Red
    }
}

Write-Host "`n🔍 Verificando datos insertados..." -ForegroundColor Yellow

try {
    $checkResponse = Invoke-WebRequest -Uri "http://localhost:8000/rest/v1/actor?select=actor_id,first_name,last_name" -Headers $headers
    $currentActors = [System.Text.Encoding]::UTF8.GetString($checkResponse.Content) | ConvertFrom-Json
    
    Write-Host "📈 Total de actores en la base de datos: $($currentActors.Count)" -ForegroundColor Cyan
    
    if ($currentActors.Count -gt 0) {
        Write-Host "`n🎭 Lista actual de actores:" -ForegroundColor Green
        $currentActors | ForEach-Object {
            Write-Host "   ID: $($_.actor_id) - $($_.first_name) $($_.last_name)" -ForegroundColor White
        }
    }
} catch {
    Write-Host "❌ Error al verificar los datos: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host "`n✨ ¡Listo! Ahora recarga tu aplicación React para ver los actores." -ForegroundColor Green