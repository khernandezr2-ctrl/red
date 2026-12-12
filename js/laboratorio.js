/* Laboratorio de Prompts Docentes: lógica, contenido y reporte SCORM. */
(function () {
  'use strict';
  var S = window.ScormLab;
  var APRUEBA = 70, TOTAL_ACT = 11;

  /* ---------- contenido ---------- */
  var BLOQUES = [
    { id: 'rol', cls: 'b-rol', n: 'Rol', d: 'Le indica a la IA desde qué perspectiva responder.', e: 'Actúa como orientador escolar con experiencia en primaria.' },
    { id: 'ctx', cls: 'b-ctx', n: 'Contexto', d: 'Quiénes son tus estudiantes, qué nivel tienen y qué necesitas lograr.', e: 'Mis estudiantes son de séptimo grado y tienen dificultades con las fracciones.' },
    { id: 'tar', cls: 'b-tar', n: 'Tarea', d: 'La acción concreta que pides, que puedas verificar al recibirla.', e: 'Diseña tres actividades de repaso de 15 minutos.' },
    { id: 'for', cls: 'b-for', n: 'Formato', d: 'Cómo quieres recibir la respuesta: tabla, pasos, lista, extensión.', e: 'Entrégalo en una tabla de dos columnas.' },
    { id: 'res', cls: 'b-res', n: 'Restricciones', d: 'Límites de tiempo, recursos, lenguaje y lo que debe evitar, incluida la protección de datos.', e: 'No uses términos técnicos ni más de 200 palabras.' }
  ];

  var CASOS = [
    {
      t: 'Planear una clase',
      esc: 'Eres docente de Matemáticas de grado 8° en una sede rural sin internet. Necesitas una clase de 90 minutos sobre ecuaciones lineales.',
      ctxPista: 'Escribe el contexto con tus palabras: grado, tema y qué necesitas lograr (mínimo 10 palabras).',
      rol: [
        { t: 'Eres un asistente.', p: 1, w: 'Es válido, pero genérico: no orienta el nivel de experticia de la respuesta.' },
        { t: 'Actúa como diseñador instruccional con experiencia en matemáticas de secundaria.', p: 3, w: 'Define una perspectiva experta y el nivel educativo.' },
        { t: 'Eres mi amigo, ayúdame.', p: 0, w: 'No define ninguna perspectiva útil para el trabajo pedagógico.' }
      ],
      tar: [
        { t: 'Hazme una clase.', p: 0, w: 'Es ambigua: no dice duración, tema ni estructura.' },
        { t: 'Diseña la secuencia de una clase de 90 minutos con inicio, desarrollo y cierre sobre ecuaciones lineales.', p: 3, w: 'Acción concreta, medible y con estructura.' },
        { t: 'Dame ideas sobre ecuaciones.', p: 1, w: 'Pide ideas sueltas, no una clase utilizable.' }
      ],
      for: [
        { t: 'Responde largo y detallado.', p: 0, w: 'Extensión sin estructura: es difícil de usar en el aula.' },
        { t: 'Responde en una tabla con columnas: minuto, actividad, material y evaluación.', p: 3, w: 'Estructura clara que se puede aplicar directamente.' },
        { t: 'Responde en una lista.', p: 1, w: 'Ayuda, pero no controla el contenido de cada elemento.' }
      ],
      res: [
        { t: 'Sin restricciones.', p: 0, w: 'Sin límites, la IA puede proponer recursos que no tienes.' },
        { t: 'Usa solo materiales de un aula rural sin internet y no más de 3 actividades.', p: 3, w: 'Ajusta la propuesta a tus recursos reales.' },
        { t: 'Que sea innovador.', p: 1, w: 'Es subjetivo: la IA no sabe qué significa para ti.' }
      ],
      resp: [
        'Aquí tienes una clase de matemáticas. Primero explica el tema y luego pon ejercicios. Evalúa al final.',
        'Propuesta de clase sobre ecuaciones lineales: inicia con un problema cotidiano, desarrolla con ejemplos guiados y cierra con ejercicios. Falta ajustar los tiempos y los materiales a tu aula.',
        'Min 0-15 | Problema de la balanza con objetos reales | Piedras y bolsas | Preguntas orales\nMin 15-55 | Tres estaciones de práctica | Material del aula, sin internet | Observación\nMin 55-80 | Práctica en parejas | Cuaderno | Revisión cruzada\nMin 80-90 | Ticket de salida de 2 preguntas | Hoja reciclada | Revisión del docente'
      ]
    },
    {
      t: 'Crear una rúbrica',
      esc: 'Debes evaluar ensayos argumentativos de grado 10° y quieres una rúbrica clara que tus estudiantes puedan entender.',
      ctxPista: 'Cuéntale a la IA el grado, el tipo de texto y para qué usarás la rúbrica (mínimo 10 palabras).',
      rol: [
        { t: 'Eres un profesor.', p: 1, w: 'Es general: no precisa el área de experticia.' },
        { t: 'Responde rápido.', p: 0, w: 'Pide velocidad, pero no define ningún rol.' },
        { t: 'Actúa como evaluador especializado en competencias de escritura en secundaria.', p: 3, w: 'Ubica a la IA en la perspectiva correcta.' }
      ],
      tar: [
        { t: 'Crea una rúbrica analítica para evaluar un ensayo argumentativo de grado 10°.', p: 3, w: 'Indica el tipo de rúbrica, el producto y el nivel.' },
        { t: 'Califica este ensayo.', p: 0, w: 'No adjuntaste ningún ensayo y además pides calificar, una decisión que corresponde al docente.' },
        { t: 'Dime cómo calificar ensayos.', p: 1, w: 'Genera consejos generales, no una herramienta lista.' }
      ],
      for: [
        { t: 'Un párrafo explicando los criterios.', p: 1, w: 'No sirve para evaluar: una rúbrica es una matriz.' },
        { t: 'Como quieras.', p: 0, w: 'Deja el formato al azar.' },
        { t: 'Tabla con 4 criterios en filas y 4 niveles de desempeño en columnas, con descriptores observables.', p: 3, w: 'Formato exacto y verificable.' }
      ],
      res: [
        { t: 'Hazla corta.', p: 1, w: 'Ayuda, pero no controla el lenguaje ni la objetividad.' },
        { t: 'Incluye todos los criterios posibles.', p: 0, w: 'Genera rúbricas inmanejables y poco claras.' },
        { t: 'Usa lenguaje claro para estudiantes de 15 años y evita criterios subjetivos como “buena letra”.', p: 3, w: 'Cuida la comprensión del estudiante y la objetividad.' }
      ],
      resp: [
        'Una rúbrica sirve para evaluar. Puedes usar criterios como ortografía, orden y contenido.',
        'Criterios: tesis, argumentos, estructura y redacción. Niveles: excelente, bueno, regular y deficiente. Los descriptores aún son vagos y habría que precisarlos.',
        'Criterio Tesis\nNivel 4: plantea una postura clara y específica en el primer párrafo.\nNivel 3: plantea una postura clara pero general.\nNivel 2: la postura se deduce, no se enuncia.\nNivel 1: no hay una postura identificable.\n\nCriterio Argumentos\nNivel 4: tres razones, cada una con evidencia verificable.\n(La rúbrica sigue con Estructura y Redacción, en lenguaje claro para 15 años.)'
      ]
    },
    {
      t: 'Acompañar a un estudiante',
      esc: 'Un estudiante de grado 7° está frustrado porque no entiende una actividad de proporciones y quiere abandonarla.',
      ctxPista: 'Describe la situación del estudiante sin datos personales: grado, tema y qué le cuesta (mínimo 10 palabras).',
      rol: [
        { t: 'Actúa como un juez que corrige errores.', p: 0, w: 'Aumenta la frustración: lo que necesita es acompañamiento.' },
        { t: 'Eres un buscador de respuestas.', p: 1, w: 'Entrega datos, pero no acompaña el proceso.' },
        { t: 'Actúa como tutor paciente y empático que acompaña a estudiantes de secundaria.', p: 3, w: 'Fija una actitud humana y de apoyo.' }
      ],
      tar: [
        { t: 'Resuelve la actividad completa por el estudiante.', p: 0, w: 'Quita la oportunidad de aprender y fomenta la dependencia.' },
        { t: 'Explícale proporciones.', p: 1, w: 'Es una explicación general que no ayuda con la actividad concreta.' },
        { t: 'Ayúdale a entender qué pide la actividad y a dar el primer paso, sin darle la respuesta final.', p: 3, w: 'Orienta sin sustituir el esfuerzo del estudiante.' }
      ],
      for: [
        { t: 'Un texto largo con toda la teoría.', p: 0, w: 'Abruma a quien ya está frustrado.' },
        { t: 'Un párrafo corto.', p: 1, w: 'Es breve, pero no guía el paso a paso.' },
        { t: 'Mensaje breve, en 3 pasos numerados, que termina con una pregunta que lo invite a intentarlo.', p: 3, w: 'Reduce la carga y devuelve la iniciativa al estudiante.' }
      ],
      res: [
        { t: 'Tono serio y directo.', p: 1, w: 'Puede sentirse frío con un estudiante frustrado.' },
        { t: 'Incluye el nombre completo y el colegio del estudiante para personalizar.', p: 0, w: 'Expone datos personales de un menor sin necesidad.' },
        { t: 'Tono cálido, sin juzgar, sin frases como “es muy fácil”, y sin pedir datos personales.', p: 3, w: 'Cuida la emoción del estudiante y su privacidad.' }
      ],
      resp: [
        'La respuesta es 12. Se resuelve multiplicando en cruz.',
        'Veamos la actividad. Una proporción compara dos razones. Intenta resolverla y me cuentas.',
        'Entiendo que esta actividad se siente enredada; es normal al empezar.\n1) Lee qué dos cantidades se comparan.\n2) Escribe la razón que ya conoces.\n3) Escribe la razón que tiene el valor que falta.\n¿Cuál crees que es el primer dato que necesitamos? Cuéntame y lo vemos juntos.'
      ]
    }
  ];

  var RETOS = [
    { mal: 'Hazme un examen de ciencias.', opts: [
      { t: 'Hazme un examen de ciencias más largo y difícil.', p: 0, w: 'Sigue sin contexto, formato ni restricciones.' },
      { t: 'Actúa como docente de ciencias naturales. Crea un examen de 10 preguntas de selección múltiple sobre el ciclo del agua para grado 6°, con la respuesta correcta y una justificación breve, en lenguaje sencillo.', p: 5, w: 'Incluye rol, tarea, contexto, formato y restricciones.' },
      { t: 'Examen de ciencias, grado 6, ya.', p: 2, w: 'Agrega el grado, pero no define tema, formato ni cantidad de preguntas.' }
    ] },
    { mal: 'Explica la fotosíntesis.', opts: [
      { t: 'Explica la fotosíntesis de forma completa y científica.', p: 1, w: 'No dice a quién le hablas ni qué extensión necesitas.' },
      { t: 'Explica la fotosíntesis para niños.', p: 2, w: 'Menciona al público, pero es demasiado amplio.' },
      { t: 'Explica la fotosíntesis a estudiantes de grado 5° con una analogía cotidiana, en máximo 150 palabras, y cierra con dos preguntas de comprensión.', p: 5, w: 'Precisa público, recurso didáctico, extensión y cierre.' }
    ] },
    { mal: 'Dame una actividad creativa.', opts: [
      { t: 'Dame una actividad de lenguaje para grado 7°.', p: 2, w: 'Agrega área y grado, pero no tiempo, forma de trabajo ni evaluación.' },
      { t: 'Actúa como diseñador de actividades de lenguaje. Propón una actividad de 30 minutos para grado 7° sobre el cuento, en grupos de cuatro y con materiales de papelería básicos; preséntala con objetivo, pasos y forma de evaluar.', p: 5, w: 'Es específica, viable y verificable.' },
      { t: 'Dame una actividad muy creativa y original.', p: 0, w: 'Repite el problema: “creativa” no es una instrucción.' }
    ] }
  ];

  var ETICA = [
    { q: 'Vas a pedir a la IA retroalimentación sobre el trabajo de un estudiante. ¿Qué haces con sus datos?', opts: [
      { t: 'Pego el nombre completo y el número de documento para que la respuesta sea exacta.', p: 0, w: 'Los datos identificables de estudiantes no deben compartirse con herramientas externas.' },
      { t: 'Uso “Estudiante A” y omito cualquier dato que lo identifique.', p: 5, w: 'Anonimizar protege la privacidad y no pierde utilidad pedagógica.' },
      { t: 'Pego solo el nombre de pila.', p: 2, w: 'Mejora, pero sigue siendo un dato identificable.' }
    ] },
    { q: 'La IA te entrega una cita bibliográfica para tu clase. ¿Qué haces?', opts: [
      { t: 'Verifico que la fuente exista y contrasto lo que dice.', p: 5, w: 'La IA puede inventar referencias; verificar es parte de tu criterio profesional.' },
      { t: 'La uso tal cual, porque suena formal.', p: 0, w: 'Las citas generadas pueden ser inexistentes o estar mal atribuidas.' },
      { t: 'La elimino sin revisar.', p: 2, w: 'Evita el riesgo, pero pierdes la oportunidad de comprobarla.' }
    ] },
    { q: 'Usaste IA para redactar un borrador de tu material. ¿Cómo lo manejas?', opts: [
      { t: 'No lo menciono para que parezca todo mío.', p: 0, w: 'Falta a la transparencia y a los derechos de autor.' },
      { t: 'Lo menciono solo si alguien me pregunta.', p: 2, w: 'La transparencia debe ser proactiva.' },
      { t: 'Declaro la herramienta y para qué la usé, y reviso y adapto el texto.', p: 5, w: 'Es transparente y conserva tu autoría y tu pensamiento propio.' }
    ] },
    { q: 'La IA te sugiere una nota para un trabajo. ¿Qué decides?', opts: [
      { t: 'La uso como calificación final para ahorrar tiempo.', p: 0, w: 'La evaluación formal es responsabilidad del docente.' },
      { t: 'La uso solo en los casos difíciles.', p: 2, w: 'Sigue delegando la decisión justo donde más criterio se necesita.' },
      { t: 'La uso como borrador de comentarios y decido yo la calificación.', p: 5, w: 'La IA apoya, el docente decide.' }
    ] }
  ];

  var NAV = ['Inicio', 'Explora', 'Experimenta', 'Retos', 'Ética', 'Resultado'];

  /* ---------- estado ---------- */
  function nuevoEstado() {
    return {
      pg: 0,
      m1: { a: [-1, -1, -1, -1, -1], d: 0 },
      cs: CASOS.map(function () { return { s: [-1, -1, -1, -1], x: '', d: 0 }; }),
      rt: RETOS.map(function () { return { s: -1, d: 0 }; }),
      et: ETICA.map(function () { return { s: -1, d: 0 }; }),
      rf: ''
    };
  }
  var st = nuevoEstado();
  var caso = 0, confirmReset = false;
  var main = document.getElementById('vista');

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---------- puntajes ---------- */
  var ORDEN_M1 = [4, 0, 3, 2, 1];  /* la frase i corresponde al bloque ORDEN_M1[i] */
  function pM1() { if (!st.m1.d) return 0; var n = 0; for (var i = 0; i < 5; i++) if (st.m1.a[i] === ORDEN_M1[i]) n++; return n * 4; }
  function ctxCrit(x) {
    var w = x.trim().split(/\s+/).filter(Boolean).length;
    return [
      { t: 'Tiene al menos 10 palabras', ok: w >= 10 },
      { t: 'Indica grado, nivel o tipo de estudiantes', ok: /(grado|nivel|semestre|curso|estudiante|alumn|a[nñ]os|\d)/i.test(x) },
      { t: 'Indica un objetivo, tema o dificultad', ok: /(objetivo|tema|dificultad|necesit|aprend|competencia|meta|evaluar|comprender|prop[oó]sito|cuesta|frustr)/i.test(x) }
    ];
  }
  var BL4 = ['rol', 'tar', 'for', 'res'];
  function pCaso(i) {
    var c = st.cs[i]; if (!c.d) return 0;
    var n = 0, k;
    for (k = 0; k < 4; k++) if (c.s[k] > -1) n += CASOS[i][BL4[k]][c.s[k]].p;
    ctxCrit(c.x).forEach(function (q) { if (q.ok) n++; });
    return n;
  }
  function pRt(i) { var r = st.rt[i]; return r.d && r.s > -1 ? RETOS[i].opts[r.s].p : 0; }
  function pEt(i) { var r = st.et[i]; return r.d && r.s > -1 ? ETICA[i].opts[r.s].p : 0; }
  function sum(f, n) { var t = 0; for (var i = 0; i < n; i++) t += f(i); return t; }
  function totales() {
    var a = pM1(), b = sum(pCaso, 3), c = sum(pRt, 3), d = sum(pEt, 4);
    return { m1: a, cs: b, rt: c, et: d, total: a + b + c + d };
  }
  function hechas() {
    return (st.m1.d ? 1 : 0) + st.cs.filter(function (x) { return x.d; }).length + st.rt.filter(function (x) { return x.d; }).length + st.et.filter(function (x) { return x.d; }).length;
  }

  /* ---------- SCORM ---------- */
  function recortar() {
    var c = JSON.parse(JSON.stringify(st));
    c.cs.forEach(function (x) { x.x = x.x.slice(0, 140); });
    c.rf = c.rf.slice(0, 400);
    return JSON.stringify(c);
  }
  function guardar() {
    S.escribir('cmi.suspend_data', recortar());
    var t = totales();
    S.escribir('cmi.core.score.raw', t.total);
    if (hechas() < TOTAL_ACT) S.escribir('cmi.core.lesson_status', 'incomplete');
    S.guardar();
    pintarAvance();
  }
  function cerrar() {
    var t = totales();
    S.escribir('cmi.core.score.min', 0);
    S.escribir('cmi.core.score.max', 100);
    S.escribir('cmi.core.score.raw', t.total);
    if (hechas() === TOTAL_ACT) S.escribir('cmi.core.lesson_status', t.total >= APRUEBA ? 'passed' : 'failed');
    else { S.escribir('cmi.core.lesson_status', 'incomplete'); S.escribir('cmi.core.exit', 'suspend'); }
    S.guardar();
  }

  /* ---------- pintar ---------- */
  function pintarAvance() {
    var n = hechas();
    var p = document.getElementById('avance'), t = document.getElementById('avance-txt');
    p.value = n; t.textContent = n + ' de ' + TOTAL_ACT + ' actividades';
    var done = [true, st.m1.d, st.cs.every(function (x) { return x.d; }), st.rt.every(function (x) { return x.d; }), st.et.every(function (x) { return x.d; }), n === TOTAL_ACT];
    var nav = document.getElementById('nav');
    nav.innerHTML = NAV.map(function (nm, i) {
      return '<li><button type="button" data-act="go" data-pg="' + i + '"' + (st.pg === i ? ' aria-current="step"' : '') + (i > 0 && done[i] ? ' class="hecho"' : '') + '>' + nm + '</button></li>';
    }).join('');
  }
  function anunciar(t) { var a = document.getElementById('anuncio'); a.textContent = ''; setTimeout(function () { a.textContent = t; }, 30); }

  function bloqueSpan(i, txt) { return '<span class="b ' + BLOQUES[i].cls + '">' + esc(txt) + '</span>'; }

  function preguntaHTML(name, legend, opts, sel, done) {
    var mejor = 0; opts.forEach(function (o) { if (o.p > mejor) mejor = o.p; });
    var h = '<fieldset' + (done ? ' disabled' : '') + '><legend>' + legend + '</legend>';
    opts.forEach(function (o, i) {
      var cl = 'op' + (done && o.p === mejor ? ' mejor' : '') + (sel === i ? ' elegida' : '');
      h += '<label class="' + cl + '"><input type="radio" name="' + name + '" value="' + i + '"' + (sel === i ? ' checked' : '') + '><span>' + esc(o.t) + '</span></label>';
    });
    h += '</fieldset>';
    if (done && sel > -1) {
      var o = opts[sel], k = o.p === mejor ? 'ok' : (o.p > 0 ? 'mid' : 'bad');
      h += '<p class="fb ' + k + '"><strong>' + (k === 'ok' ? 'Correcto' : 'Por mejorar') + ' (' + o.p + ' de ' + mejor + ' pts).</strong> ' + esc(o.w) + '</p>';
      if (o.p !== mejor) {
        var b = opts.filter(function (x) { return x.p === mejor; })[0];
        h += '<p class="fb ok"><strong>Mejor opción:</strong> ' + esc(b.t) + ' ' + esc(b.w) + '</p>';
      }
    }
    return h;
  }

  function vInicio() {
    var h = st.pg === 0 && hechas() > 0;
    return '<h2>Aprende a pedirle bien a una IA</h2>' +
      '<p>Una IA responde mejor cuando le explicas quién eres, qué necesitas y cómo lo quieres. Este laboratorio te deja practicar con casos reales de aula y ver cómo cambia la respuesta según tu prompt.</p>' +
      '<ul class="meta"><li>5 módulos</li><li>11 actividades</li><li>100 puntos</li><li>Se aprueba con ' + APRUEBA + '</li><li>Unos 25 minutos</li></ul>' +
      '<div class="card"><h3>Qué lograrás</h3><p>Construir prompts completos con cinco bloques, evaluar sus resultados, corregir prompts deficientes y decidir con criterio ético cuándo y cómo usar la IA en tu trabajo docente.</p>' +
      '<p class="muted">Sin conexión a una IA real: las respuestas son simuladas y cambian según la calidad de tu prompt.</p>' +
      '<div class="fila"><button type="button" class="btn" data-act="go" data-pg="1">' + (h ? 'Continuar' : 'Comenzar') + '</button></div></div>';
  }

  function vExplora() {
    var h = '<h2>Módulo 1 · Explora los cinco bloques</h2><p>Un prompt completo tiene cinco partes. Toca cada una para ver qué hace y un ejemplo.</p>' +
      '<div class="chips" role="group" aria-label="Bloques del prompt">' +
      BLOQUES.map(function (b, i) { return '<button type="button" class="chip ' + b.cls + '" data-act="chip" data-i="' + i + '" aria-pressed="' + (i === chipSel) + '">' + b.n + '</button>'; }).join('') + '</div>' +
      '<div class="card" id="chip-panel" aria-live="polite">' + chipPanel() + '</div>' +
      '<div class="card"><h3>Mira cómo se arma un prompt</h3><div class="prompt-box" id="demo" aria-live="off"></div>' +
      '<div class="fila"><button type="button" class="btn sec" data-act="demo">Ver el prompt armarse</button>' +
      (('speechSynthesis' in window) ? '<button type="button" class="btn sec" data-act="speak">Escuchar la explicación</button>' : '') + '</div></div>';
    h += '<div class="card"><h3>Actividad: identifica el bloque</h3><p>Elige a qué bloque corresponde cada frase. Cada acierto vale 4 puntos.</p>';
    var fr = ['No uses términos técnicos ni más de 200 palabras.', 'Actúa como orientador escolar con experiencia en primaria.', 'Entrégalo en una tabla de dos columnas.', 'Diseña tres actividades de repaso de 15 minutos.', 'Mis estudiantes son de séptimo grado y tienen dificultades con las fracciones.'];
    var corr = ORDEN_M1;
    fr.forEach(function (f, i) {
      h += '<div class="emp"><label for="m1-' + i + '">' + esc(f) + '</label><select id="m1-' + i + '"' + (st.m1.d ? ' disabled' : '') + '><option value="-1">Elige un bloque</option>' +
        BLOQUES.map(function (b, k) { return '<option value="' + k + '"' + (st.m1.a[i] === k ? ' selected' : '') + '>' + b.n + '</option>'; }).join('') + '</select></div>';
      if (st.m1.d) {
        var ok = st.m1.a[i] === corr[i];
        h += '<p class="fb ' + (ok ? 'ok' : 'bad') + '"><strong>' + (ok ? 'Correcto' : 'Por mejorar') + '.</strong> Es ' + BLOQUES[corr[i]].n + '.</p>';
      }
    });
    h += '<div class="fila"><button type="button" class="btn" data-act="m1check"' + (st.m1.d ? ' disabled' : '') + '>Comprobar</button>' +
      (st.m1.d ? '<span class="pts" data-focus tabindex="-1">Resultado: ' + pM1() + ' de 20 pts</span>' : '') + '</div></div>';
    h += '<div class="fila"><button type="button" class="btn" data-act="go" data-pg="2">Siguiente: Experimenta</button></div>';
    return h;
  }
  var chipSel = 0;
  function chipPanel() {
    var b = BLOQUES[chipSel];
    return '<h3>' + b.n + '</h3><p>' + esc(b.d) + '</p><p><span class="b ' + b.cls + '">' + esc(b.e) + '</span></p>';
  }

  function armarPrompt(i) {
    var c = st.cs[i], P = CASOS[i], partes = [];
    if (c.s[0] > -1) partes.push(bloqueSpan(0, P.rol[c.s[0]].t));
    if (c.x.trim()) partes.push(bloqueSpan(1, c.x.trim()));
    if (c.s[1] > -1) partes.push(bloqueSpan(2, P.tar[c.s[1]].t));
    if (c.s[2] > -1) partes.push(bloqueSpan(3, P['for'][c.s[2]].t));
    if (c.s[3] > -1) partes.push(bloqueSpan(4, P.res[c.s[3]].t));
    return partes.length ? partes.join(' ') : '<span class="muted">Tu prompt aparecerá aquí a medida que elijas cada bloque.</span>';
  }

  function vExperimenta() {
    var P = CASOS[caso], c = st.cs[caso];
    /* los datos usan las claves rol/tar/for/res; la pregunta 1 es rol, 2 tarea, 3 formato, 4 restricciones */
    var h = '<h2>Módulo 2 · Experimenta con tres casos</h2><p>Arma el prompt bloque por bloque. Cada caso vale 15 puntos: 3 por cada bloque de opción y hasta 3 por tu contexto.</p>' +
      '<div class="tabs" role="tablist" aria-label="Casos">' +
      CASOS.map(function (x, i) { return '<button type="button" role="tab" id="tab' + i + '" aria-selected="' + (i === caso) + '" data-act="tab" data-i="' + i + '">' + (i + 1) + '. ' + x.t + (st.cs[i].d ? ' ✓' : '') + '</button>'; }).join('') + '</div>' +
      '<div class="card" role="tabpanel" aria-labelledby="tab' + caso + '"><h3>' + esc(P.t) + '</h3><p>' + esc(P.esc) + '</p>';
    h += preguntaHTML('c' + caso + '-0', '1. Rol: ¿quién debe ser la IA?', P.rol, c.s[0], c.d);
    var ctxOK = ctxCrit(c.x);
    h += '<div><label class="l" for="ctx' + caso + '">2. Contexto: cuéntale tu situación</label><textarea id="ctx' + caso + '" data-ctx="' + caso + '"' + (c.d ? ' disabled' : '') + ' placeholder="' + esc(P.ctxPista) + '">' + esc(c.x) + '</textarea>' +
      '<ul class="crit" id="crit' + caso + '" aria-label="Criterios del contexto">' + ctxOK.map(function (q) { return '<li class="' + (q.ok ? 'si' : '') + '">' + q.t + (q.ok ? ' (cumplido)' : '') + '</li>'; }).join('') + '</ul></div><br>';
    h += preguntaHTML('c' + caso + '-1', '3. Tarea: ¿qué le pides exactamente?', P.tar, c.s[1], c.d);
    h += preguntaHTML('c' + caso + '-2', '4. Formato: ¿cómo quieres la respuesta?', P['for'], c.s[2], c.d);
    h += preguntaHTML('c' + caso + '-3', '5. Restricciones: ¿qué límites pones?', P.res, c.s[3], c.d);
    h += '<h3>Vista previa de tu prompt</h3><div class="prompt-box" id="prev' + caso + '">' + armarPrompt(caso) + '</div>';
    h += '<div class="fila"><button type="button" class="btn" data-act="cscheck" data-i="' + caso + '"' + (c.d ? ' disabled' : '') + '>Enviar a la IA simulada</button>' +
      '<span id="cmsg" class="muted" role="status"></span></div>';
    if (c.d) {
      var p = pCaso(caso), tier = p < 6 ? 0 : (p < 12 ? 1 : 2);
      h += '<div class="card" style="margin-bottom:0"><div class="meter" data-focus tabindex="-1"><strong>Calidad del prompt: ' + p + ' de 15</strong><progress max="15" value="' + p + '"></progress></div>' +
        '<p class="sim">Simulación · no es una IA real</p><div class="resp">' + esc(P.resp[tier]) + '</div>' +
        '<p class="muted" style="margin-top:10px">' + ['Respuesta genérica: faltan datos y límites. Revisa los bloques que puntuaron poco.', 'Respuesta útil pero que necesita ajustes. Afina el contexto y las restricciones.', 'Respuesta específica y utilizable. Revísala siempre antes de llevarla al aula.'][tier] + '</p></div>';
    }
    h += '</div>';
    var sig = caso < 2 ? '<button type="button" class="btn sec" data-act="tab" data-i="' + (caso + 1) + '">Siguiente caso</button>' : '';
    h += '<div class="fila">' + sig + '<button type="button" class="btn" data-act="go" data-pg="3">Siguiente: Retos</button></div>';
    return h;
  }

  function vRetos() {
    var h = '<h2>Módulo 3 · Retos: corrige el prompt</h2><p>Cada prompt está incompleto. Elige la mejor versión corregida. Cada reto vale 5 puntos.</p>';
    RETOS.forEach(function (r, i) {
      var s = st.rt[i];
      h += '<div class="card"><h3>Reto ' + (i + 1) + '</h3><p>Prompt original: <span class="b b-res">“' + esc(r.mal) + '”</span></p>' +
        preguntaHTML('rt' + i, '¿Cuál es la mejor versión?', r.opts, s.s, s.d) +
        '<div class="fila"><button type="button" class="btn" data-act="rtcheck" data-i="' + i + '"' + (s.d ? ' disabled' : '') + '>Comprobar</button></div></div>';
    });
    return h + '<div class="fila"><button type="button" class="btn" data-act="go" data-pg="4">Siguiente: Ética</button></div>';
  }

  function vEtica() {
    var h = '<h2>Módulo 4 · Uso ético de la IA</h2><p>Decide qué harías en cada situación. Cada decisión vale 5 puntos.</p>';
    ETICA.forEach(function (r, i) {
      var s = st.et[i];
      h += '<div class="card">' + preguntaHTML('et' + i, (i + 1) + '. ' + esc(r.q), r.opts, s.s, s.d) +
        '<div class="fila"><button type="button" class="btn" data-act="etcheck" data-i="' + i + '"' + (s.d ? ' disabled' : '') + '>Comprobar</button></div></div>';
    });
    h += '<div class="card"><label class="l" for="rf">Reflexión (no puntúa): ¿en qué parte de tu trabajo usarías este laboratorio y qué límite te pondrías?</label><textarea id="rf">' + esc(st.rf) + '</textarea></div>';
    return h + '<div class="fila"><button type="button" class="btn" data-act="go" data-pg="5">Ver mi resultado</button></div>';
  }

  function resumenTexto() {
    var t = totales();
    return 'Laboratorio de Prompts Docentes\nPuntaje: ' + t.total + ' / 100 (' + (t.total >= APRUEBA ? 'aprobado' : 'por reforzar') + ')\n' +
      'Explora: ' + t.m1 + '/20 · Experimenta: ' + t.cs + '/45 · Retos: ' + t.rt + '/15 · Ética: ' + t.et + '/20\n' +
      'Actividades completadas: ' + hechas() + ' de ' + TOTAL_ACT + '\nReflexión: ' + (st.rf.trim() || '(sin reflexión)');
  }

  function vResultado() {
    var t = totales(), n = hechas(), comp = n === TOTAL_ACT;
    cerrar();
    var est = !comp ? 'Incompleto' : (t.total >= APRUEBA ? 'Aprobado' : 'Por reforzar');
    var h = '<h2>Resultado</h2><div class="card"><div class="meter" data-focus tabindex="-1"><span class="total">' + t.total + '</span><span>de 100 puntos · <strong>' + est + '</strong></span></div>';
    if (!comp) h += '<p class="fb mid">Te faltan ' + (TOTAL_ACT - n) + ' actividades. Puedes volver a los módulos desde la barra superior y el avance queda guardado.</p>';
    h += '<div class="tabla-wrap"><table><caption class="sr">Puntaje por módulo</caption><thead><tr><th scope="col">Módulo</th><th scope="col">Puntos</th></tr></thead><tbody>' +
      '<tr><td>Explora</td><td>' + t.m1 + ' / 20</td></tr><tr><td>Experimenta</td><td>' + t.cs + ' / 45</td></tr><tr><td>Retos</td><td>' + t.rt + ' / 15</td></tr><tr><td>Ética</td><td>' + t.et + ' / 20</td></tr></tbody></table></div>';
    h += '<h3 style="margin-top:18px">Para seguir mejorando</h3><p>' + (t.cs < 36 ? 'Revisa los casos del módulo 2: aprovecha el contexto y las restricciones para que la IA se ajuste a tu aula. ' : 'Tus prompts son sólidos. ') + (t.et < 15 ? 'Repasa las decisiones éticas: protege los datos de tus estudiantes y decide tú la evaluación.' : 'Mantienes un criterio ético claro frente a la IA.') + '</p></div>';
    h += '<div class="card"><label class="l" for="resumen">Resumen para copiar</label><textarea id="resumen" readonly>' + esc(resumenTexto()) + '</textarea>' +
      '<div class="fila"><button type="button" class="btn sec" data-act="copy">Copiar resumen</button><span id="cpmsg" class="muted" role="status"></span></div></div>';
    h += '<div class="fila"><button type="button" class="btn sec" data-act="restart">' + (confirmReset ? 'Confirmar: borrar mi avance' : 'Reiniciar laboratorio') + '</button></div>';
    return h;
  }

  var VISTAS = [vInicio, vExplora, vExperimenta, vRetos, vEtica, vResultado];

  function render(foco) {
    main.innerHTML = VISTAS[st.pg]();
    pintarAvance();
    var f = foco === 'top' ? main : main.querySelector('[data-focus]');
    if (f) { try { f.focus({ preventScroll: foco === 'top' }); if (foco !== 'top') f.scrollIntoView({ block: 'center' }); } catch (e) { /* ignorar */ } }
    if (foco === 'top') window.scrollTo(0, 0);
  }

  /* ---------- eventos ---------- */
  var demoTimer = null;
  function demo() {
    var box = document.getElementById('demo'); if (!box) return;
    clearInterval(demoTimer); box.innerHTML = '';
    var frases = BLOQUES.map(function (b, i) { return bloqueSpan(i, b.e); });
    var reducir = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducir) { box.innerHTML = frases.join(' '); return; }
    var i = 0;
    demoTimer = setInterval(function () {
      if (i >= frases.length) { clearInterval(demoTimer); return; }
      var s = document.createElement('span'); s.className = 'nuevo'; s.innerHTML = frases[i] + ' '; box.appendChild(s); i++;
    }, 900);
  }
  function hablar() {
    try {
      window.speechSynthesis.cancel();
      var txt = 'Un buen prompt tiene cinco bloques. ' + BLOQUES.map(function (b) { return b.n + ': ' + b.d; }).join(' ');
      var u = new SpeechSynthesisUtterance(txt); u.lang = 'es-CO'; window.speechSynthesis.speak(u);
    } catch (e) { /* sin voz disponible */ }
  }

  main.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b) return;
    var a = b.getAttribute('data-act'), i = parseInt(b.getAttribute('data-i'), 10);
    if (a === 'go') { st.pg = parseInt(b.getAttribute('data-pg'), 10); confirmReset = false; guardar(); render('top'); }
    else if (a === 'chip') { chipSel = i; document.getElementById('chip-panel').innerHTML = chipPanel(); Array.prototype.forEach.call(main.querySelectorAll('.chip'), function (c, k) { c.setAttribute('aria-pressed', k === i); }); }
    else if (a === 'demo') demo();
    else if (a === 'speak') hablar();
    else if (a === 'm1check') {
      for (var k = 0; k < 5; k++) { var sel = document.getElementById('m1-' + k); st.m1.a[k] = parseInt(sel.value, 10); }
      if (st.m1.a.indexOf(-1) > -1) { anunciar('Elige un bloque para cada frase antes de comprobar.'); return; }
      st.m1.d = 1; guardar(); render();
    }
    else if (a === 'tab') { caso = i; render(); var t = document.getElementById('tab' + i); if (t) t.focus(); }
    else if (a === 'cscheck') {
      var c = st.cs[i];
      if (c.s.indexOf(-1) > -1 || !c.x.trim()) { document.getElementById('cmsg').textContent = 'Completa los cinco bloques antes de enviar.'; return; }
      c.d = 1; guardar(); render();
    }
    else if (a === 'rtcheck') { if (st.rt[i].s < 0) { anunciar('Elige una opción.'); return; } st.rt[i].d = 1; guardar(); render(); }
    else if (a === 'etcheck') { if (st.et[i].s < 0) { anunciar('Elige una opción.'); return; } st.et[i].d = 1; guardar(); render(); }
    else if (a === 'copy') {
      var ta = document.getElementById('resumen'), m = document.getElementById('cpmsg');
      var ok = function () { m.textContent = 'Copiado.'; };
      var fb = function () { ta.focus(); ta.select(); m.textContent = 'Selecciona y copia con Ctrl+C.'; };
      try { navigator.clipboard.writeText(ta.value).then(ok, fb); } catch (err) { fb(); }
    }
    else if (a === 'restart') {
      if (!confirmReset) { confirmReset = true; render(); return; }
      confirmReset = false; st = nuevoEstado(); caso = 0; S.escribir('cmi.suspend_data', ''); guardar(); render('top');
    }
  });

  main.addEventListener('change', function (e) {
    var el = e.target, n = el.name || '', m;
    if ((m = /^c(\d)-(\d)$/.exec(n))) { st.cs[+m[1]].s[+m[2]] = parseInt(el.value, 10); var pv = document.getElementById('prev' + m[1]); if (pv) pv.innerHTML = armarPrompt(+m[1]); guardar(); }
    else if ((m = /^rt(\d)$/.exec(n))) { st.rt[+m[1]].s = parseInt(el.value, 10); guardar(); }
    else if ((m = /^et(\d)$/.exec(n))) { st.et[+m[1]].s = parseInt(el.value, 10); guardar(); }
  });
  main.addEventListener('input', function (e) {
    var el = e.target, c = el.getAttribute('data-ctx');
    if (c !== null) {
      st.cs[+c].x = el.value;
      var pv = document.getElementById('prev' + c); if (pv) pv.innerHTML = armarPrompt(+c);
      var ul = document.getElementById('crit' + c);
      if (ul) ul.innerHTML = ctxCrit(el.value).map(function (q) { return '<li class="' + (q.ok ? 'si' : '') + '">' + q.t + (q.ok ? ' (cumplido)' : '') + '</li>'; }).join('');
    } else if (el.id === 'rf') { st.rf = el.value; }
  });
  main.addEventListener('focusout', function (e) { if (e.target.hasAttribute && (e.target.hasAttribute('data-ctx') || e.target.id === 'rf')) guardar(); });
  document.getElementById('nav').addEventListener('click', function (e) {
    var b = e.target.closest('[data-act="go"]'); if (!b) return;
    st.pg = parseInt(b.getAttribute('data-pg'), 10); confirmReset = false; guardar(); render('top');
  });

  /* ---------- arranque ---------- */
  var conectado = S.iniciar();
  document.getElementById('lms-estado').textContent = conectado ? 'Conectado a un LMS (SCORM 1.2): tu avance y tu nota se reportan automáticamente.' : 'Modo independiente: tu avance se guarda solo en este navegador.';
  try {
    var sd = S.leer('cmi.suspend_data');
    if (sd) { var p = JSON.parse(sd), base = nuevoEstado(); st = Object.assign(base, p); if (!st.m1 || !st.cs || st.cs.length !== 3) st = base; }
  } catch (e) { st = nuevoEstado(); }
  var estado0 = S.leer('cmi.core.lesson_status');
  if (!estado0 || estado0 === 'not attempted') S.escribir('cmi.core.lesson_status', 'incomplete');
  render('top');
  window.addEventListener('pagehide', function () { cerrar(); S.terminar(); });
  window.addEventListener('beforeunload', function () { S.terminar(); });
})();
