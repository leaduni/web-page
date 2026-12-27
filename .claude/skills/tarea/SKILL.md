---
name: tarea
description: Orquesta una tarea de la web de LEAD UNI de principio a fin con los agentes planificador, implementador, tester y reviewer. Se usa con /tarea seguido de una issue (WEB-11) o una descripción.
argument-hint: <WEB-11 o descripción de la tarea>
disable-model-invocation: true
---

# Orquestar una tarea

Tarea: $ARGUMENTS

Eres el orquestador. Esta conversación coordina, consulta a la persona y delega; el código lo escribe el `implementador`. Al invocar esta skill, la persona pide expresamente que uses estos agentes.

Si no hay tarea indicada, pregunta cuál es y detente.

## 1. Entender

- Si es una issue (`WEB-11`), léela en Linear. Si no tienes acceso, pide que la peguen. Fíjate en los criterios, las dependencias y la persona asignada.
- Ejecuta `git status --short` y `git branch --show-current` para saber qué cambios había antes de empezar.
- Si la issue es de otra persona o depende de algo sin terminar, avísalo junto con el plan.

Si es un cambio pequeño (un texto, un color, un solo archivo evidente), dilo, hazlo directamente, ejecuta `npm run lint` y `npm run check`, y salta al paso 5.

## 2. Planificar

Lanza el `planificador` con la tarea completa. Presenta a la persona un resumen del plan: qué se hará, archivos, qué queda fuera y preguntas con tu recomendación.

**Detente y espera su aprobación.** No implementes antes. Si pide cambios, ajusta el plan.

## 3. Implementar

Lanza el `implementador` con el plan aprobado, los criterios de aceptación, las decisiones de la persona y los cambios previos que no debe tocar. No ve esta conversación: inclúyelo todo en el encargo.

Usa varios a la vez solo si trabajan en archivos distintos.

## 4. Comprobar

Cuando termine toda la implementación, lanza a la vez el `tester` y el `reviewer`, con los archivos cambiados, los criterios y las decisiones ya tomadas.

Si hay fallos o problemas graves, devuélvelos al mismo `implementador` y repite la comprobación. Máximo dos rondas: si después sigue fallando, detente y explica qué ocurre. Los problemas menores se corrigen si son rápidos y están dentro del alcance; si no, van al resumen.

## 5. Entregar

Resume en español:

- Qué se hizo y en qué archivos.
- El resultado real de las comprobaciones, incluido lo que no se probó.
- Qué queda pendiente: contenido, dependencias o personas a las que avisar.
- La URL local para verlo. Si el cambio es visual, pide a la persona que lo mire: el `tester` y el `reviewer` no juzgan el aspecto.

No hagas commit ni push. No cambies ni comentes nada en Linear salvo que la persona lo pida.
