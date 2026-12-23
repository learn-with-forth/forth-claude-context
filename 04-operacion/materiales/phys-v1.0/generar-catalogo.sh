#!/usr/bin/env bash
# Forth: genera el catálogo de materiales a partir del temario y de los kits existentes.
# Uso (Git Bash, desde esta carpeta):  bash generar-catalogo.sh
# Entrada:  ../../pedagogia/temarios/04-physics.md  y  unidades/*.js
# Salida:   catalogo.js (visor) · CATALOGO.md (lectura en GitHub) · catalogo.csv (una fila por pieza, para Airtable)
# No edites los tres archivos de salida a mano: cambia el temario o los kits y vuelve a ejecutar.
set -euo pipefail
cd "$(dirname "$0")"
TEM=../../pedagogia/temarios/04-physics.md
KITS=$(grep -ho 'code: `PHYS-[0-9.]*`' unidades/*.js | grep -o 'PHYS-[0-9.]*' | sort -u | tr '\n' ' ')

awk -v kits="$KITS" '
BEGIN { n=split(kits,a," "); for(i=1;i<=n;i++) K[a[i]]=1
  np=split("SL|Diapositiva del hook|Maestro|Engage-Predict|en;HC|Science Hook card|Alumno|Engage-Predict-Assess|en;CN|Concept notes|Alumno|Explain|en;PR|Practice|Alumno|Apply-Transfer|en;XT|Exit ticket|Alumno|Assess|en;TG|Guía del maestro|Maestro|Todas|es;AK|Clave de respuestas|Maestro|Todas|en-es",P,";")
  js="catalogo.js"; md="CATALOGO.md"; csv="catalogo.csv"
  print "/* Generado por generar-catalogo.sh a partir del temario PHYS. No editar a mano. */\nwindow.CATALOGO = { units: [], topics: [] };" > js
  printf "\357\273\277codigo,pieza,tema_codigo,tema,unidad_codigo,unidad,nivel,audiencia,fase,idioma,ngss,sesiones,version,estado\n" > csv
  print "# Catálogo de materiales: Física (PHYS)\n\n> Archivo generado por `generar-catalogo.sh`. No editar a mano. Cómo leer los códigos: [CLASIFICACION.md](../CLASIFICACION.md).\n" > md
}
function clean(s){ gsub(/[*`]/,"",s); gsub(/^ +| +$/,"",s); return s }
function q(s){ gsub(/\\/,"\\\\",s); gsub(/"/,"\\\"",s); return "\"" s "\"" }
function c(s){ gsub(/"/,"\"\"",s); return "\"" s "\"" }
{ sub(/\r$/,"") }
/^## PHYS-[0-9][0-9]\. / { u=substr($2,1,7); ut=$0; sub(/^## PHYS-[0-9][0-9]\. /,"",ut); ng=""; pre=""; pend=1; next }
pend && /^\*\*Prerrequisitos/ {
  m=split($0,b," · "); pre=b[1]; ng=""; for(i=1;i<=m;i++) if (b[i] ~ /NGSS/) ng=b[i]
  sub(/^[^:]*:\*\* */,"",pre); sub(/^[^:]*:\*\* */,"",ng); pre=clean(pre); ng=clean(ng)
  opc=(ut ~ /opcional/)
  print "CATALOGO.units.push({code:" q(u) ",title:" q(ut) ",ngss:" q(ng) ",prereq:" q(pre) "});" >> js
  print "\n## " u " · " ut "\n\n| Código | Tema | Nivel | Ses. | Estado | Piezas |\n|---|---|---|---:|---|---|" >> md
  pend=0; next }
/^\| PHYS-[0-9][0-9]\.[0-9][0-9] \|/ {
  split($0,f,/ *\| */); code=f[2]; t=clean(f[3]); d=clean(f[4]); o=clean(f[5]); s=f[6]
  niv="Regular"; if (t ~ /\(H\)/ || ut ~ /honors/) { niv="Honors"; sub(/ *\(H\)/,"",t) }
  st=(code in K)?"Borrador":"Planeado"; tot++; if (code in K) hechos++
  print "CATALOGO.topics.push({code:" q(code) ",title:" q(t) ",temas:" q(d) ",objective:" q(o) ",sessions:" s+0 ",level:" q(niv) "});" >> js
  pz=""
  for(i=1;i<=np;i++){ split(P[i],p,"|"); full=code "-K1-" p[1]; pz=pz (i>1?" · ":"") "`" p[1] "`"
    print c(full) "," c(p[2]) "," c(code) "," c(t) "," c(u) "," c(ut) "," c(niv) "," c(p[3]) "," c(p[4]) "," c(p[5]) "," c(ng) "," s+0 "," c((code in K)?"1.0":"") "," c(st) >> csv }
  print "| `" code "-K1` | " t " | " niv " | " s " | " ((code in K)?"**Borrador v1.0**":"Planeado") " | " ((code in K)?pz:"—") " |" >> md }
END { print "\n---\n\n**Avance:** " hechos " de " tot " temas con kit." >> md; print hechos " de " tot " temas con kit" }
' "$TEM"
