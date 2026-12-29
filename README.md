# Pulso

Monitor de recursos para la barra de menús de macOS y la barra de tareas de Windows 11.

### [Descargar la última versión](https://github.com/pablitobruno/pulso-releases/releases/latest)

| Tu equipo | Archivo que tenés que descargar | Requisitos |
|---|---|---|
| **Windows** | `Pulso-…-Windows-instalador.exe` | Windows 11 de 64 bits |
| **Windows, sin instalar** | `Pulso-…-Windows-portable.zip` | Windows 11 de 64 bits |
| **Mac** | `Pulso-…-Mac.zip` | Apple silicon · macOS 26 o posterior |

Cada versión tiene el mismo número en los dos sistemas. Los demás archivos (`appcast.xml`, `pulso-windows.json` y `SHA256SUMS`) los usa Pulso para comprobar las actualizaciones: no hace falta descargarlos.

## Instalar en Windows

Abrí el instalador y seguí los pasos. Se instala solo para tu usuario, sin permisos de administrador, y se quita desde Configuración → Aplicaciones.

Pulso todavía no tiene un certificado comercial, así que puede aparecer «Windows protegió su PC». Si lo descargaste de esta página, tocá «Más información» y después «Ejecutar de todas formas». Si lo bloquea el Control inteligente de aplicaciones, por ahora no se puede usar en ese equipo; no desactives esa protección.

**Sin instalar:** creá una carpeta nueva, extraé ahí todo el ZIP portable y abrí `Pulso.exe`. No uses «Archivos de programa»: ahí Windows no deja guardar los ajustes ni actualizar.

## Instalar en Mac

Descomprimí el ZIP y copiá Pulso.app a Aplicaciones. Las compilaciones actuales tienen firma local y no están notarizadas por Apple. No desactives las protecciones de macOS.

## Actualizaciones

Pulso busca versiones nuevas una vez por día y solo instala las que llevan su firma. Se cambia en Ajustes → General.
