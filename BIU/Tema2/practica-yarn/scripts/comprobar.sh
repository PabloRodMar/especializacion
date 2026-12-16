#!/bin/bash
# Comprueba que el cluster esta listo para la practica (tarda 1-2 minutos).
# Uso: docker compose exec resourcemanager bash /practica/comprobar.sh
fallos=0
ok()   { echo "[ OK ]  $1"; }
mal()  { echo "[FALLO] $1"; echo "        -> $2"; fallos=$((fallos+1)); }

conf="${HADOOP_CONF_DIR:-/opt/hadoop/etc/hadoop}"
jar=$(ls "$HADOOP_HOME"/share/hadoop/mapreduce/hadoop-mapreduce-examples-*.jar 2>/dev/null | head -n 1)

if [ -n "$HADOOP_HOME" ] && [ -n "$jar" ]; then ok "1/5 Programas de ejemplo encontrados"
else mal "1/5 No se encuentran los programas de ejemplo" "El fichero config no es el de la practica: vuelve a descomprimir el ZIP"; fi

if grep -q "HADOOP_MAPRED_HOME=/opt/hadoop" "$conf/mapred-site.xml" 2>/dev/null; then ok "2/5 Configuracion de MapReduce correcta"
else mal "2/5 La configuracion de MapReduce no es correcta" "Haz 'docker compose down', descomprime de nuevo el ZIP y arranca otra vez"; fi

prueba=/tmp/comprobar-$$.txt
echo "hola hdfs" > "$prueba"
hecho=0
for intento in 1 2 3 4 5 6; do
  if hdfs dfs -put -f "$prueba" /comprobar.txt >/dev/null 2>&1; then hecho=1; break; fi
  sleep 10
done
rm -f "$prueba"
hdfs dfs -rm -f -skipTrash /comprobar.txt >/dev/null 2>&1
if [ "$hecho" = 1 ]; then ok "3/5 HDFS guarda ficheros"
else mal "3/5 HDFS no responde" "Mira 'docker compose ps -a' y 'docker compose logs datanode'"; fi

nodos=0
for intento in 1 2 3 4 5 6; do
  nodos=$(yarn node -list 2>/dev/null | grep -c "RUNNING")
  [ "$nodos" -ge 1 ] && break
  sleep 10
done
if [ "$nodos" -ge 1 ]; then ok "4/5 YARN ve $nodos NodeManager(s)"
else mal "4/5 YARN no ve ningun NodeManager" "Mira en http://localhost:8088 -> Nodes si sale UNHEALTHY (disco lleno)"; fi

if [ "$fallos" = 0 ]; then
  echo "        Lanzando un trabajo pequeno de prueba, espera..."
  if timeout 240 yarn jar "$jar" pi 2 1000 > /tmp/comprobar.log 2>&1; then ok "5/5 MapReduce ejecuta trabajos"
  else mal "5/5 El trabajo de prueba no ha terminado bien" "Ensena a tu profesor las ultimas lineas:"; tail -n 15 /tmp/comprobar.log; fi
else
  echo "[ -- ]  5/5 No se lanza el trabajo de prueba hasta arreglar lo anterior"
fi

echo
if [ "$fallos" = 0 ]; then echo "TODO LISTO: puedes empezar la Parte 1."
else echo "Hay $fallos problema(s). Arreglalos antes de seguir."; exit 1; fi
