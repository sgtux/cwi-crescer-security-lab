// Remove externalReferences com URL inválida do SBOM gerado pelo pnpm.
// Alguns pacotes publicam URLs como "http://private package" (com espaço),
// que quebram a validação de schema do CycloneDX no Dependency-Track.
const fs = require('fs')

const file = process.argv[2] || 'bom.json'
const bom = JSON.parse(fs.readFileSync(file, 'utf8'))

const isValidUrl = url => {
    if (typeof url !== 'string' || /[\s<>"{}|\\^`]/.test(url))
        return false
    try {
        new URL(url)
        return true
    } catch {
        return false
    }
}

let removed = 0

const sanitize = component => {
    if (Array.isArray(component.externalReferences)) {
        const before = component.externalReferences.length
        component.externalReferences = component.externalReferences.filter(r => isValidUrl(r.url))
        removed += before - component.externalReferences.length
        if (!component.externalReferences.length)
            delete component.externalReferences
    }
    if (Array.isArray(component.components))
        component.components.forEach(sanitize)
}

if (bom.metadata && bom.metadata.component)
    sanitize(bom.metadata.component)
;(bom.components || []).forEach(sanitize)

fs.writeFileSync(file, JSON.stringify(bom, null, 2))
console.log(`${file}: ${removed} referência(s) externa(s) inválida(s) removida(s).`)
