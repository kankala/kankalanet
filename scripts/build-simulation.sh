#!/bin/sh
set -eu

cd "$(dirname "$0")/.."
GOOS=js GOARCH=wasm GOTOOLCHAIN=local go build -trimpath -ldflags='-s -w' \
  -o src/simulation/operations.wasm scripts/simulation/main.go
cp "$(go env GOROOT)/lib/wasm/wasm_exec.js" src/simulation/wasm_exec.js
cp "$(go env GOROOT)/LICENSE" src/simulation/GO-LICENSE.txt
