# Estimador de transferencias Tutu

Calculadora de costos de transferencia, patentamiento 0 km y prenda en Córdoba, para Tutu Automotores.

**La calculadora ahora está en los accesos de TUTU, con mail y clave:** https://tutu-appshet-production.up.railway.app/accesos/transferencias/ (repo `tutu-appshet`, `privado/herramientas/transferencias/index.html`). Esta página solo lleva a esa dirección.

## Qué calcula

Total = arancel DNRPA + sellos de Rentas + honorarios de gestoría + prenda + deudas a cargo del comprador.

- **Transferencia sin F17:** arancel 1% (mínimo 32 MRPA) + firma 8A, sellos 1,5%.
- **Venta de Tutu con F17:** igual, con sellos 0,6%. Dentro de los 90 días, el arancel baja 10%.
- **Ingreso a Tutu con F17:** sin arancel ni sellos.
- **Patentamiento 0 km:** arancel 1% (0,8% por RUNA), sellos 1,5%.
- **Prenda:** sello 1,2%, inscripción 1 por mil (mínimo 12 MRPA) y gastos de gestor.

## Cambiar los aranceles

- **En la página:** sección "Aranceles y alícuotas". El cambio queda guardado solo en ese navegador.
- **Para todos:** editar la línea `const P0={...}` de ese archivo y subir el cambio. Quien haya modificado aranceles en su navegador tiene que tocar "Volver a los valores originales". Al cambiarlos, actualizar también la fecha "Al 18/12/2026".

## Valores a confirmar

- MRPA $1.109: estimado; se actualiza cada 4 meses.
- Gastos de gestor por prenda $47.500: punto medio entre $40.000 y $55.000.
- Honorarios por ingreso con F17: se usan los $135.000 generales.
- Patentamiento 0 km: sin calibrar con presupuestos reales.

## Probar las cuentas

En `tutu-appshet`, con Node instalado: `node pruebas/transferencias.test.js`. Compara la fórmula con los casos de referencia.
