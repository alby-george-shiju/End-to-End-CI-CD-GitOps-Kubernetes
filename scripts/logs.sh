#!/bin/bash
set -euo pipefail

DIR="$HOME/notes-logs"
FILE="$DIR/backend-$(date +%F-%H%M%S).log"

mkdir -p "$DIR"
kubectl logs -l app=backend --since=24h --prefix --tail=-1 > "$FILE"
gzip "$FILE"
find "$DIR" -name "*.gz" -mtime +7 -delete
echo "Saved $FILE.gz"
