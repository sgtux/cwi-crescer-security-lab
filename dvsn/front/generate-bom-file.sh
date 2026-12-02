#!/bin/bash
set -euo pipefail

# Executa a partir da pasta do front, independente de onde o script foi chamado
cd "$(dirname "$0")"

# Gera o SBOM (CycloneDX 1.6) e remove URLs inválidas que quebram a validação do Dependency-Track
pnpm run bom
