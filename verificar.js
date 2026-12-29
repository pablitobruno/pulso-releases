// Comprueba firmas, tamaños, direcciones y versiones antes de publicar. Lo usa .github/workflows/release.yml.
const fs = require('node:fs'), crypto = require('node:crypto')
const MAC = 'Fr6F9ZlWm6VDCgTUxpAPpWiWMees2zHeYJc6TxSAX94='
const WINDOWS = 'MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEKZjFG4EuF+slxBtUwAaaBLV/wP+VkFS3Zs9OrkzN9WhVIorUR3z0NEA8rnL2w3R71wmpbTSmJ280l934zB8A2g=='
const BASE = 'https://github.com/pablitobruno/pulso-releases/releases/download/v'
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')
const exigir = (ok, texto) => { if (!ok) throw Error(texto) }

function mac() {
  const key = crypto.createPublicKey({ key: Buffer.concat([Buffer.from('302a300506032b6570032100', 'hex'), Buffer.from(MAC, 'base64')]), format: 'der', type: 'spki' })
  const firmado = (data, firma) => exigir(crypto.verify(null, data, key, Buffer.from(firma, 'base64')), 'Mac: firma inválida')
  const feed = fs.readFileSync('appcast.xml')
  const [, sig, len] = feed.toString().match(/<!-- sparkle-signatures:\nedSignature: (\S+)\nlength: (\d+)\n-->\n$/)
  const xml = feed.subarray(0, Number(len)), texto = xml.toString()
  firmado(xml, sig)
  const [, version] = texto.match(/<sparkle:shortVersionString>(\d+\.\d+\.\d+)</)
  const name = `Pulso-${version}-Mac.zip`, data = fs.readFileSync(name)
  exigir(texto.includes(`url="${BASE}${version}/${name}" length="${data.length}"`), 'Mac: URL o tamaño incorrectos')
  firmado(data, texto.match(/sparkle:edSignature="([^"]+)"/)[1])
  exigir(`${sha(name)}  ${name}` === fs.readFileSync('SHA256SUMS', 'utf8').trim(), 'Mac: SHA-256')
  return version
}

function windows(version) {
  const sobre = JSON.parse(fs.readFileSync('pulso-windows.json')), datos = Buffer.from(sobre.datos, 'base64')
  const key = crypto.createPublicKey({ key: Buffer.from(WINDOWS, 'base64'), format: 'der', type: 'spki' })
  exigir(crypto.verify('sha256', datos, { key, dsaEncoding: 'ieee-p1363' }, Buffer.from(sobre.firma, 'base64')), 'Windows: firma inválida')
  const d = JSON.parse(datos), zip = `Pulso-${version}-Windows-portable.zip`, inst = `Pulso-${version}-Windows-instalador.exe`
  exigir(d.version === version, `Windows: el paquete es ${d.version} y el de Mac, ${version}`)
  exigir(d.url === `${BASE}${version}/${zip}`, 'Windows: URL incorrecta')
  exigir(d.bytes === fs.statSync(zip).size && d.sha256.toLowerCase() === sha(zip), 'Windows: el portable no es el firmado')
  exigir(d.instalador === inst && d.instaladorSha256.toLowerCase() === sha(inst), 'Windows: el instalador no es el firmado')
}

if (process.argv[2] === 'mac') {
  const version = mac()
  if (process.env.GITHUB_ENV) fs.appendFileSync(process.env.GITHUB_ENV, `PULSO_VERSION=${version}\n`)
  console.log('Mac verificado:', version)
} else {
  windows(process.env.PULSO_VERSION)
  console.log('Windows verificado:', process.env.PULSO_VERSION)
}
