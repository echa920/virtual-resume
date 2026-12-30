# Writes smaller JPEG copies of public/media images to resume/pdf-media/media/
# so the printed portfolio PDF stays well under the 5 MB limit of college
# upload boxes (full-size originals make it about 5.2 MB).
# resume/portfolio.mjs uses these copies automatically when the folder exists.
#
#   powershell -NoProfile -ExecutionPolicy Bypass -File resume/shrink-media.ps1
#
# Drawings and the certificate keep more pixels so their fine lines and small
# text stay legible; photos are printed small and compress harder.
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$src = Join-Path $root 'public\media'
$out = Join-Path $PSScriptRoot 'pdf-media\media'
New-Item -ItemType Directory -Force $out | Out-Null

$sharp = 'rover-*', 'ut-certificate-*'
$jpeg = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }

Get-ChildItem $src -File | Where-Object { $_.Extension -in '.jpg', '.jpeg', '.png' } | ForEach-Object {
  $file = $_
  $isSharp = @($sharp | Where-Object { $file.Name -like $_ }).Count -gt 0
  $max = if ($isSharp) { 1000 } else { 760 }
  $quality = if ($isSharp) { 86 } else { 74 }

  $image = [System.Drawing.Image]::FromFile($file.FullName)
  $scale = [Math]::Min(1.0, $max / [Math]::Max($image.Width, $image.Height))
  $w = [int]($image.Width * $scale)
  $h = [int]($image.Height * $scale)
  $bitmap = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bitmap)
  # PNG drawings may be transparent; JPEG has no alpha, so lay them on white.
  $g.Clear([System.Drawing.Color]::White)
  $g.InterpolationMode = 'HighQualityBicubic'
  $g.DrawImage($image, 0, 0, $w, $h)
  $image.Dispose()

  $params = New-Object System.Drawing.Imaging.EncoderParameters 1
  $params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]$quality)
  $bitmap.Save((Join-Path $out ($file.BaseName + '.jpg')), $jpeg, $params)
  $g.Dispose()
  $bitmap.Dispose()
}

"Wrote $((Get-ChildItem $out).Count) images to $out"
