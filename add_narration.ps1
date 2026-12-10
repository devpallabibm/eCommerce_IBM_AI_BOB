# Generates TTS narration (Windows SAPI) and muxes it into the recorded walkthrough video.
# Usage: powershell -File add_narration.ps1 -Video <input.webm> -Ffmpeg <path\to\ffmpeg.exe>
param(
  [Parameter(Mandatory = $true)][string]$Video,
  [Parameter(Mandatory = $true)][string]$Ffmpeg,
  [string]$Output = "videos\BookHaven_3Min_Walkthrough_Narrated.mp4"
)

Add-Type -AssemblyName System.Speech

# Start time (seconds) -> narration text. Times were matched to the frames of the actual recording.
$segments = @(
  @{ t = 1;   text = "Welcome to BookHaven, a modern e-commerce bookstore. The homepage opens with a hero showcase and a clean navigation bar." },
  @{ t = 11;  text = "Scrolling down, we see featured books and browsable categories." },
  @{ t = 21;  text = "Further down are the bestsellers and customer testimonials, followed by the newsletter signup and footer." },
  @{ t = 40;  text = "In the catalog, live search in the top bar finds books as you type." },
  @{ t = 50;  text = "The sidebar filters by category, such as Technology and Coding." },
  @{ t = 58;  text = "The sort menu orders results by highest rated or by price, low to high." },
  @{ t = 68;  text = "Hovering a book card reveals Quick View, a modal where readers can compare formats without leaving the catalog." },
  @{ t = 79;  text = "The details page shows the book's formats, pricing, and specifications." },
  @{ t = 89;  text = "Further down are the rating breakdown and verified customer reviews." },
  @{ t = 102; text = "Readers can save a book to the wishlist, then add it to the shopping bag." },
  @{ t = 111; text = "The cart drawer slides in with a live order summary." },
  @{ t = 116; text = "On the full cart page, customers review their items and can enter a promo code. Invalid codes are rejected with a clear message." },
  @{ t = 126; text = "Checkout collects contact details and the shipping address." },
  @{ t = 136; text = "Customers choose a shipping method, then enter their payment details." },
  @{ t = 145; text = "Placing the order brings up a confirmation message." },
  @{ t = 153; text = "The profile page asks guests to sign in to see their orders and saved addresses." },
  @{ t = 160; text = "The wishlist collects every saved book in one place." },
  @{ t = 167; text = "And back at the homepage, that is the BookHaven shopping experience, from browsing to checkout. Thanks for watching." }
)

$tmp = Join-Path $env:TEMP "bh_narration"
Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Force $tmp | Out-Null

$synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
$synth.SelectVoice("Microsoft Zira Desktop")
$synth.Rate = 0

$inputs = @("-i", $Video)
$filters = @()
$labels = ""
for ($i = 0; $i -lt $segments.Count; $i++) {
  $wav = Join-Path $tmp ("seg{0:D2}.wav" -f $i)
  $synth.SetOutputToWaveFile($wav)
  $synth.Speak($segments[$i].text)
  $synth.SetOutputToNull()
  $inputs += @("-i", $wav)
  $ms = [int]($segments[$i].t * 1000)
  $filters += ("[{0}:a]adelay={1}|{1}[a{2}]" -f ($i + 1), $ms, $i)
  $labels += "[a$i]"
}
$synth.Dispose()

$filters += ("{0}amix=inputs={1}:normalize=0:duration=longest[aout]" -f $labels, $segments.Count)
$filterComplex = $filters -join ";"

New-Item -ItemType Directory -Force (Split-Path $Output) | Out-Null
$ffArgs = @("-y", "-hide_banner", "-loglevel", "error") + $inputs + @(
  "-filter_complex", $filterComplex,
  "-map", "0:v", "-map", "[aout]",
  "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p",
  "-c:a", "aac", "-b:a", "160k",
  "-t", "180", "-movflags", "+faststart", $Output
)
& $Ffmpeg @ffArgs
Write-Host "Saved: $Output"
