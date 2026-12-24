#!/usr/bin/env bash
# Gera as duas colunas de efeitos do cartão "Arsenal 2x7" do menu (Git Bash + ffmpeg):
#   bash scripts/menu-arsenal.sh
# Cada linha é efeito:segundo-em-que-começa. Troque os nomes para mudar o que aparece.
set -e
P=public/arsenal/previas; DUR=6
coluna() {
  local n=$1; shift; local entradas=() f="" i=0
  for e in "$@"; do
    entradas+=(-ss "${e#*:}" -t "$DUR" -i "$P/${e%:*}.mp4")
    f+="[$i]setpts=PTS-STARTPTS,fps=20,scale=360:225,tpad=stop_mode=clone:stop_duration=$DUR,trim=duration=$DUR,pad=360:232[v$i];"; i=$((i+1))
  done
  ffmpeg -loglevel error -y "${entradas[@]}" -filter_complex "$f$(for k in $(seq 0 $((i-1))); do printf '[v%s]' "$k"; done)vstack=$i" \
    -an -c:v libx264 -crf 31 -preset slow -pix_fmt yuv420p -movflags +faststart "public/links/efeitos-$n.mp4"
  ffmpeg -loglevel error -y -ss 3 -i "public/links/efeitos-$n.mp4" -frames:v 1 -quality 70 "public/links/efeitos-$n.webp"
}
coluna 1 hero-fitness:0 dock-magnify:0 footer-wordmark:1 carousel-coverflow:0.5 cursor-reveal:0.3
coluna 2 bg-shader:0 hero-barbearia:0 page-transition:0 scroll-horizontal:1 marquee-logos:0.5
