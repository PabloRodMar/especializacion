#!/bin/bash
# Lista los procesos Java de Hadoop de este contenedor: "PID  Programa".
# Hace lo mismo que "jps", que no viene en la imagen de Hadoop.
encontrado=0
for dir in /proc/[0-9]*; do
  clase=""
  while IFS= read -r -d '' arg; do
    if [[ "$arg" =~ ^org\.apache\.hadoop\.[a-zA-Z0-9_.]*[.]([A-Z][A-Za-z0-9]*)$ ]]; then
      clase="${BASH_REMATCH[1]}"
      break
    fi
  done 2>/dev/null < "$dir/cmdline"
  if [ -n "$clase" ]; then
    echo "${dir#/proc/} $clase"
    encontrado=1
  fi
done
[ "$encontrado" = 1 ] || { echo "No hay ningun proceso de Hadoop en marcha"; exit 1; }
