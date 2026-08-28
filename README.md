# Study Mate - BDD con Cucumber (Actividad extraordinaria)

Proyecto con el tutorial oficial de 10 minutos de Cucumber (JavaScript) y el
fichero `calculadora.feature` con los 4 escenarios pedidos, desarrollados
siguiendo el ciclo BDD red-green-refactor (commits alternos de pasos e
implementacion).

## Como ejecutar las pruebas

```bash
npm install
npx cucumber-js
```

## Como subir este repositorio a GitHub conservando el historial de commits

1. Crea un repositorio vacio y PUBLICO en GitHub (sin README, sin licencia).
2. Desde esta carpeta:

```bash
git remote add origin https://github.com/<tu-usuario>/study-mate-bdd.git
git branch -M main
git push -u origin main
```

Esto conserva la secuencia cronologica de commits exigida en el enunciado
(revisable con `git log --oneline --reverse`).
