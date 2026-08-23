Add-Type -AssemblyName System.Drawing

$srcPath = "C:/Users/AKSHAY/.gemini/antigravity-ide/brain/55b1abc4-40d1-4647-9dca-4d2c304be2a6/.user_uploaded/media_1787436172829.png"
$bmp = [System.Drawing.Bitmap]::FromFile($srcPath)

$minX = $bmp.Width
$minY = $bmp.Height
$maxX = 0
$maxY = 0

for ($y = 0; $y -lt $bmp.Height; $y++) {
    for ($x = 0; $x -lt $bmp.Width; $x++) {
        $pixel = $bmp.GetPixel($x, $y)
        if ($pixel.A -gt 10) {
            if ($x -lt $minX) { $minX = $x }
            if ($x -gt $maxX) { $maxX = $x }
            if ($y -lt $minY) { $minY = $y }
            if ($y -gt $maxY) { $maxY = $y }
        }
    }
}

$pad = 12
$cropX = [Math]::Max(0, $minX - $pad)
$cropY = [Math]::Max(0, $minY - $pad)
$cropW = [Math]::Min($bmp.Width - $cropX, ($maxX - $minX + 1) + ($pad * 2))
$cropH = [Math]::Min($bmp.Height - $cropY, ($maxY - $minY + 1) + ($pad * 2))

Write-Host "Found content: X=$cropX, Y=$cropY, W=$cropW, H=$cropH"

# 1. Create Cropped Logo
$cropRect = New-Object System.Drawing.Rectangle($cropX, $cropY, $cropW, $cropH)
$croppedBmp = $bmp.Clone($cropRect, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)

# Save high-res trimmed logo
$croppedBmp.Save("c:/Users/AKSHAY/Videos/Bkg file/bkg-platform/public/bkg-logo.png", [System.Drawing.Imaging.ImageFormat]::Png)
$croppedBmp.Save("c:/Users/AKSHAY/Videos/Bkg file/bkg-platform/public/logo.png", [System.Drawing.Imaging.ImageFormat]::Png)
Write-Host "Saved public/bkg-logo.png and public/logo.png"

# Helper function for high-quality resizing onto square canvas
function Create-SquareIcon($targetSize, $outputPath) {
    $sq = New-Object System.Drawing.Bitmap($targetSize, $targetSize, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($sq)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.Clear([System.Drawing.Color]::Transparent)

    $scale = [Math]::Min(($targetSize * 0.90) / $cropW, ($targetSize * 0.90) / $cropH)
    $destW = [int]($cropW * $scale)
    $destH = [int]($cropH * $scale)
    $destX = [int](($targetSize - $destW) / 2)
    $destY = [int](($targetSize - $destH) / 2)

    $g.DrawImage($croppedBmp, $destX, $destY, $destW, $destH)
    $g.Dispose()

    $sq.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $sq.Dispose()
    Write-Host "Generated $outputPath ($targetSize x $targetSize)"
}

Create-SquareIcon 32 "c:/Users/AKSHAY/Videos/Bkg file/bkg-platform/public/favicon.png"
Create-SquareIcon 32 "c:/Users/AKSHAY/Videos/Bkg file/bkg-platform/public/favicon.ico"
Create-SquareIcon 32 "c:/Users/AKSHAY/Videos/Bkg file/bkg-platform/src/app/favicon.ico"
Create-SquareIcon 180 "c:/Users/AKSHAY/Videos/Bkg file/bkg-platform/public/apple-touch-icon.png"
Create-SquareIcon 180 "c:/Users/AKSHAY/Videos/Bkg file/bkg-platform/src/app/apple-icon.png"
Create-SquareIcon 192 "c:/Users/AKSHAY/Videos/Bkg file/bkg-platform/public/icon-192.png"
Create-SquareIcon 192 "c:/Users/AKSHAY/Videos/Bkg file/bkg-platform/src/app/icon.png"
Create-SquareIcon 512 "c:/Users/AKSHAY/Videos/Bkg file/bkg-platform/public/icon-512.png"

$croppedBmp.Dispose()
$bmp.Dispose()
Write-Host "Logo & Favicons generated successfully!"
