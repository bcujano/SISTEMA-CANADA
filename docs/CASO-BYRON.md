# Caso de Byron (primer usuario) · plan para llegar a Canadá

Redactado: 2026-10-19. Meta de Byron: **máximo 2 años**; ideal, un patrocinador que lo necesite allá en pocos días; deseo: llegar en menos de 30 días. Lo que sigue separa lo que se puede prometer de lo que no.

## Perfil (dicho por Byron)
Ecuatoriano, 37 años. Vivió en Canadá 2011–2013 como dependiente de un diplomático (no cuenta como trabajo ni estudio
canadiense). Corredor profesional de bienes raíces; título de artesano en construcción civil; 8 semestres de arquitectura sin
título; fundador y director ejecutivo de una empresa inmobiliaria y constructora (administración de obras, contratos, obras
entregadas y en proceso). Los datos de su familia y el detalle del perfil **no van en este repositorio público**: viven en su
cuenta, dentro del sistema.
**Faltan datos** (no se suponen): prueba de idioma y notas, ahorros, años por ocupación, TEER de cada cargo.

## Lo que se puede y no se puede prometer
- **30 días hasta estar en Canadá:** como visitante puede ser rápido si le aprueban la visa de visitante (Ecuador la exige; **verificar** en canada.ca). Como residente o trabajador, no: ningún sistema lo acelera, y quien lo prometa miente.
- **Patrocinador «en 10 días»:** un empleador puede ofrecer el puesto en días, pero el permiso de trabajo con oferta casi siempre pasa por un proceso del empleador (LMIA) que toma meses, salvo excepciones (**verificar** cuáles aplican a su caso). El sistema busca empleadores y excepciones; no puede garantizar plazos.
- **2 años:** es una meta realista de perseguir con varias vías en paralelo.

## Vías con más potencial para este perfil (por verificar contra fuentes oficiales)
1. **Transferencia dentro de la empresa:** si 321 abre o se asocia con una entidad canadiense (relación calificada), el permiso de trabajo no pasa por LMIA. Requiere estructura legal real; consultar con un RCIC o abogado.
2. **Oferta de empleo de un empleador designado** (Atlántico, piloto rural): aceptan oficios y puestos TEER 0 a 3 según la ocupación. Ocupaciones candidatas por verificar en la NOC: gerencia de construcción, agente inmobiliario, técnico en construcción.
3. **Nominación provincial** (PNP): inventariar las corrientes de construcción, emprendimiento y bienes raíces.
4. **Express Entry (FSW)** si sus puntos y su idioma alcanzan; hoy depende de la prueba de idioma.
5. **Emprendimiento** (visa para empresas nuevas, corrientes provinciales de empresarios): requiere apoyo de una organización designada o inversión; **verificar** requisitos y costos.
6. **Estudio + permiso de graduado** como plan de respaldo.

## Qué construir para esto («el universo»)
1. **Mi caso:** guardar el perfil de Byron (necesita Supabase) y correr el diagnóstico sobre él.
2. **Buscador de empleadores:** con los datos abiertos del Gobierno de Canadá (LMIA positivos por empleador) y el Job Bank, listar empleadores de construcción y bienes raíces por provincia que ya contrataron del extranjero. Sin costo.
3. **Corrientes provinciales** de las 11 jurisdicciones: requisitos leídos en cada sitio oficial, por ocupación.
4. **Línea de tiempo y tareas** con fechas: pruebas de idioma, ECA, certificados, fondos.
5. **Mensajes de contacto** para empleadores (información, no representación) y **derivación a un RCIC** para lo formal.
6. **Alertas** de rondas y cambios de reglas.

## Regla de honestidad
El sistema nunca promete plazos que dependen del Gobierno de Canadá ni de un empleador; muestra el plazo oficial con su fuente, o dice que falta el dato.

## Lo que muestran los datos oficiales para este perfil (2026-10-19, `/empleadores` y `/mercado`)
- **Gerentes de construcción (NOC 70010, TEER 0):** 73 empleadores recibieron LMIA positivo en los 4 trimestres leídos
  (2025T2–2026T1), 83 puestos; Ontario y Columbia Británica con 27 cada uno. Es poco volumen: hay que contactar a todos.
- **Supervisores de otros oficios de la construcción (72014, TEER 2):** 195 empleadores, 234 puestos; Columbia Británica 85,
  Alberta 48, Ontario 47.
- **Carpinteros (72310, TEER 2):** 659 empleadores, 1.180 puestos.
- **Agentes inmobiliarios:** no aparecen con LMIA en los trimestres leídos (código 63101 sin registros): ese camino no se ve por empleador.
- Los avisos del Job Bank de septiembre de 2026 incluyen 247 de gerentes de construcción y 739 de carpinteros.
