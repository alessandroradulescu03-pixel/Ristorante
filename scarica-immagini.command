#!/bin/bash
# Scarica le immagini Higgsfield della piantina VORA nella cartella img/
cd "$(dirname "$0")" && mkdir -p img && cd img || exit 1
B=https://d8j0ntlcm91z4.cloudfront.net/user_3KbapUIVtGHd95wQV4evCgvqlxJ
echo "Scarico le immagini..."
curl -fsSL $B/hf_20261209_222953_a63622c8-5cf9-42d8-ae41-674ecbab7217.png -o sala.png && \
curl -fsSL $B/hf_20261209_222905_29bac6a2-9f4e-4a5a-8a60-1af050f2cac0.png -o dehors.png && \
curl -fsSL $B/hf_20261209_222904_117d626e-2cdf-4ac5-a199-845c4b886ea1.png -o tavolo-tondo.png && \
curl -fsSL $B/hf_20261209_222905_a08be246-6bbb-4531-9c36-cd3328f12929.png -o tavolo-quadrato.png && \
curl -fsSL $B/hf_20261209_222904_71cf3d35-1956-4b1a-9875-01471b1c0ad2.png -o tavolo-rettangolo.png && \
curl -fsSL $B/hf_20261209_222954_d128bbcf-3b1c-41f4-8285-0b34db99c0e9.png -o sedia.png || { echo "Errore nel download"; read -n1; exit 1; }
echo "Ottimizzo..."
sips -s format jpeg -s formatOptions 82 -Z 1800 sala.png --out sala.jpg >/dev/null
sips -s format jpeg -s formatOptions 82 -Z 1800 dehors.png --out dehors.jpg >/dev/null
rm -f sala.png dehors.png
sips -Z 512 tavolo-tondo.png tavolo-quadrato.png sedia.png >/dev/null
sips -Z 640 tavolo-rettangolo.png >/dev/null
ls -lh
echo ""
echo "Fatto! Ricarica index.html nel browser. Puoi chiudere questa finestra."
