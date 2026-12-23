#!/usr/bin/env bash
# Builds dist/humor.zip for uploading the skill to the Claude apps.
# The archive holds one top-level folder named "humor", matching the skill's name.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf dist
mkdir -p dist/humor
cp -R SKILL.md learned.template.md LICENSE references dist/humor/
(cd dist && zip -qr humor.zip humor)
rm -rf dist/humor
echo "Built dist/humor.zip"
