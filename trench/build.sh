#!/bin/sh
set -eu
cd "$(dirname "$0")"
{
cat <<'HTML'
<!doctype html><meta charset="utf-8"><title>Poppy Field</title>
<style>*{margin:0}body{display:grid;place-items:center;background:#17100e;height:100dvh}canvas{display:block;width:min(100vw,69.6875dvh);height:auto}</style>
<canvas id="art" width="1784" height="2560"></canvas>
<script>
"use strict";
HTML
cat src/*.js
echo '</script>'
} > PoppyField.html
