# Syncs your own recorded narration clips (voice\seg01.*, seg02.*, ...) into the walkthrough video.
# See NARRATION_SCRIPT.md for the lines to record and their time limits.
param(
  [Parameter(Mandatory = $true)][string]$Video,
  [Parameter(Mandatory = $true)][string]$Ffmpeg,
  [string]$VoiceDir = "voice",
  [string]$Output = "videos\BookHaven_3Min_Walkthrough_MyVoice.mp4"
)

# Start time of each clip in seconds (index 0 = seg01). Must match NARRATION_SCRIPT.md.
$starts = @(1, 11, 21, 40, 50, 58, 68, 79, 89, 102, 110, 116.5, 127.5, 136, 145, 153, 160, 167)
$trim = "silenceremove=start_periods=1:start_threshold=-40dB:start_silence=0.15,areverse,silenceremove=start_periods=1:start_threshold=-40dB:start_silence=0.25,areverse"
$videoEnd = 179.5
$maxSpeedUp = 1.35

$inputs = @("-i", $Video)
$filters = @()
$labels = ""
$n = 0

for ($i = 0; $i -lt $starts.Count; $i++) {
  $name = "seg{0:D2}" -f ($i + 1)
  $file = Get-ChildItem $VoiceDir -Filter "$name.*" -ErrorAction SilentlyContinue | Select-Object -First 1
  if (-not $file) { Write-Warning "$name not found in '$VoiceDir', skipping."; continue }

  # Measure the length after silence trimming, since that is what gets placed on the timeline.
  $info = & $Ffmpeg -hide_banner -i $file.FullName -af $trim -f null - 2>&1 | Out-String
  $times = [regex]::Matches($info, "time=(\d+):(\d+):(\d+\.\d+)")
  if ($times.Count -eq 0) { Write-Warning "$($file.Name): cannot read duration, skipping."; continue }
  $t = $times[$times.Count - 1]
  $dur = [int]$t.Groups[1].Value * 3600 + [int]$t.Groups[2].Value * 60 + [double]$t.Groups[3].Value

  $nextStart = if ($i + 1 -lt $starts.Count) { $starts[$i + 1] } else { $videoEnd }
  $window = $nextStart - $starts[$i] - 0.3
  $tempo = ""
  if ($dur -gt $window) {
    $speed = [math]::Min($dur / $window, $maxSpeedUp)
    $tempo = ("atempo={0:N3}," -f $speed)
    $msg = "{0}: {1:N1}s is longer than its {2:N1}s slot, speeding up {3:N2}x." -f $file.Name, $dur, $window, $speed
    if ($dur / $speed -gt $window) { $msg += " Still too long, so it will overlap the next clip. Re-record it shorter." }
    Write-Warning $msg
  }

  $inputs += @("-i", $file.FullName)
  $n++
  $ms = [int]($starts[$i] * 1000)
  $filters += ("[{0}:a]aresample=44100,aformat=channel_layouts=mono,{3},{1}loudnorm=I=-16:TP=-1.5:LRA=11,aresample=44100,asetpts=N/SR/TB,adelay={2}|{2}[a{0}]" -f $n, $tempo, $ms, $trim)
  $labels += "[a$n]"
}

if ($n -eq 0) { throw "No clips found in '$VoiceDir'. Expected seg01.m4a ... seg18.m4a" }

$filters += ("{0}amix=inputs={1}:normalize=0:duration=longest,aresample=async=1:first_pts=0[aout]" -f $labels, $n)

New-Item -ItemType Directory -Force (Split-Path $Output) | Out-Null
$ffArgs = @("-y", "-hide_banner", "-loglevel", "error") + $inputs + @(
  "-filter_complex", ($filters -join ";"),
  "-map", "0:v", "-map", "[aout]",
  "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p",
  "-c:a", "aac", "-b:a", "192k",
  "-t", "180", "-movflags", "+faststart", $Output
)
& $Ffmpeg @ffArgs
Write-Host "Saved: $Output ($n of $($starts.Count) clips used)"
