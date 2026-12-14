// English for you — prototipo, entrega 1 (D-016 a D-021).
// Registro simulado → onboarding (nivel y rol) → inicio con mapa → lección por tiempos verbales.
(function () {
  const $ = id => document.getElementById(id);

  const NIVELES = [
    { id: 'basico-1', nombre: 'Básico 1', desc: 'Estoy empezando', contenido: true },
    { id: 'basico-2', nombre: 'Básico 2', desc: 'Entiendo frases simples del trabajo' },
    { id: 'intermedio-1', nombre: 'Intermedio 1', desc: 'Me defiendo en reuniones sencillas' },
    { id: 'intermedio-2', nombre: 'Intermedio 2', desc: 'Hablo con mi equipo con algo de esfuerzo' },
    { id: 'avanzado', nombre: 'Avanzado', desc: 'Me comunico bien y quiero pulir' },
  ];
  const ROLES = [
    { id: 'desarrollador', nombre: 'Desarrollador', desc: 'Código, despliegues, revisiones' },
    { id: 'product-owner', nombre: 'Product Owner', desc: 'Prioridades, historias de usuario, clientes' },
    { id: 'product-designer', nombre: 'Product designer', desc: 'Estrategia, negocio, liderar diseñadores' },
    { id: 'disenador-ux-ui', nombre: 'Diseñador UX/UI', desc: 'Flujos, investigación, pantallas' },
    { id: 'qa', nombre: 'QA', desc: 'Pruebas, errores, calidad' },
  ];
  const nivelPorId = id => NIVELES.find(n => n.id === id);
  const rolPorId = id => ROLES.find(r => r.id === id);

  // ---------- Estado (solo en el navegador; sin backend) ----------
  const CLAVE = 'efy-estado-v2';
  const inicial = () => ({ sesion: false, nivel: null, rol: null, posicion: 0, aprendidas: [], practicar: [] });
  let estado = (() => {
    try { return Object.assign(inicial(), JSON.parse(localStorage.getItem(CLAVE)) || {}); }
    catch (e) { return inicial(); }
  })();
  function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch (e) { /* sin almacenamiento */ } }

  // ---------- Navegación ----------
  function mostrar(vista) {
    document.querySelectorAll('.vista').forEach(v => { v.hidden = v.dataset.vista !== vista; });
    window.scrollTo(0, 0);
    const foco = document.querySelector(`[data-vista="${vista}"] h1`);
    if (foco) { foco.setAttribute('tabindex', '-1'); foco.focus({ preventScroll: true }); }
  }
  function toast(texto) {
    const t = $('toast');
    t.textContent = texto; t.hidden = false;
    clearTimeout(toast.t); toast.t = setTimeout(() => { t.hidden = true; }, 2600);
  }
  const escapar = t => String(t).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  // ---------- 1. Registro ----------
  $('btn-google').addEventListener('click', () => {
    estado.sesion = true; guardar();
    irANivel();
  });

  // ---------- 2. Nivel ----------
  function irANivel() {
    $('opciones-nivel').innerHTML = NIVELES.map(n =>
      `<button class="opcion" data-nivel="${n.id}"><span class="opcion-nombre">${n.nombre}</span><span class="opcion-desc">${n.desc}</span></button>`
    ).join('') + `<button class="opcion" data-nivel="basico-1"><span class="opcion-nombre">No estoy segura</span><span class="opcion-desc">Empezamos en Básico 1. Más adelante tendremos una prueba de nivel.</span></button>`;
    mostrar('nivel');
  }
  $('opciones-nivel').addEventListener('click', e => {
    const b = e.target.closest('[data-nivel]'); if (!b) return;
    estado.nivel = b.dataset.nivel; guardar();
    irARol(false);
  });

  // ---------- 3. Rol ----------
  let editandoRol = false;
  function irARol(editar) {
    editandoRol = editar;
    $('paso-rol').textContent = editar ? 'Cambiar rol' : 'Paso 2 de 2';
    $('opciones-rol').innerHTML = ROLES.map(r =>
      `<button class="opcion" data-rol="${r.id}"><span class="opcion-nombre">${r.nombre}</span><span class="opcion-desc">${r.desc}</span></button>`
    ).join('');
    mostrar('rol');
  }
  $('opciones-rol').addEventListener('click', e => {
    const b = e.target.closest('[data-rol]'); if (!b) return;
    estado.rol = b.dataset.rol; guardar();
    if (editandoRol) { irAInicio(); toast(`Listo, tus frases ahora son de ${rolPorId(estado.rol).nombre}.`); return; }
    $('preparando-texto').textContent = `Organizando tus palabras de ${nivelPorId(estado.nivel).nombre} para ${rolPorId(estado.rol).nombre}…`;
    mostrar('preparando');
    setTimeout(irAInicio, 1800);
  });

  // ---------- 5. Inicio ----------
  const ICONO_CARPETA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-8l-2-2z"/></svg>';

  function irAInicio() {
    detenerEscucha();
    const rol = rolPorId(estado.rol);
    $('chip-rol').textContent = `${rol.nombre} · cambiar`;
    const total = window.WORDS.length;
    const w = window.WORDS[estado.posicion % total];
    $('continuar-titulo').textContent = `Básico 1 · ${w.palabra}`;
    $('continuar-sub').textContent = `Palabra ${estado.posicion % total + 1} de ${total} · cerca de 1 minuto`;
    const aprendidas = estado.aprendidas.length;
    $('aprendidas-num').textContent = aprendidas;
    $('practicar-num').textContent = estado.practicar.length;

    $('mapa').innerHTML = NIVELES.map(n => {
      const actual = n.id === estado.nivel;
      const info = n.contenido ? `${total} palabras · ${aprendidas} aprendidas` : '200 palabras · frases en camino';
      const progreso = n.contenido ? Math.round(aprendidas / total * 100) : 0;
      return `<li class="${actual ? 'actual' : ''}">
        <span class="nodo" aria-hidden="true"></span>
        <button class="nivel-carpeta" data-nivel="${n.id}" aria-label="${n.nombre}. ${info}${actual ? '. Estás aquí' : ''}">
          <span class="carpeta-icono">${ICONO_CARPETA}</span>
          <span>
            <span class="nivel-nombre">${n.nombre}</span>
            <span class="nivel-info">${info}</span>
            ${n.contenido ? `<span class="barra"><span style="width:${progreso}%"></span></span>` : ''}
          </span>
          ${actual ? '<span class="aqui">Estás aquí</span>' : (n.contenido ? '' : '<span class="pill">Pronto</span>')}
        </button>
      </li>`;
    }).join('');
    mostrar('inicio');
  }
  $('chip-rol').addEventListener('click', () => irARol(true));
  $('btn-continuar').addEventListener('click', () => iniciarPalabra());
  $('btn-ver-mazo').addEventListener('click', irAMazo);
  $('mapa').addEventListener('click', e => {
    const b = e.target.closest('[data-nivel]'); if (!b) return;
    const n = nivelPorId(b.dataset.nivel);
    if (n.contenido) iniciarPalabra();
    else toast(`Estamos preparando las frases de ${n.nombre}. Mientras tanto, practica en Básico 1.`);
  });
  $('btn-reiniciar').addEventListener('click', () => {
    estado = inicial(); guardar();
    mostrar('login');
  });

  // ---------- Mazo "Para practicar" (D-024) ----------
  const palabraPorId = id => window.WORDS.find(w => w.id === id);

  function pintarMazo() {
    const n = estado.practicar.length;
    $('mazo-sub').textContent = n
      ? `${n} ${n === 1 ? 'palabra' : 'palabras'} para repasar cuando quieras, a tu ritmo.`
      : 'Tu mazo está al día. Cuando dejes una palabra para después, aparecerá aquí.';
    $('btn-practicar-mazo').hidden = !n;
    $('mazo-lista').innerHTML = estado.practicar.map(palabraPorId).map(w =>
      `<li>
        <button class="mazo-palabra" data-practicar="${w.id}">
          <span class="mazo-en" lang="en">${escapar(w.palabra)}</span>
          <span class="mazo-es">${escapar(w.traduccion)}</span>
        </button>
        <button class="link" data-quitar="${w.id}" aria-label="Quitar ${escapar(w.palabra)} del mazo">Quitar</button>
      </li>`
    ).join('');
  }
  function irAMazo() { detenerEscucha(); pintarMazo(); mostrar('mazo'); }

  // Practica una palabra del mazo; "cola" son las que faltan en esta ronda.
  function practicarMazo(primera) {
    const cola = estado.practicar.filter(id => id !== primera);
    cola.unshift(primera);
    iniciarPalabra({ cola, total: cola.length });
  }
  $('btn-practicar-mazo').addEventListener('click', () => practicarMazo(estado.practicar[0]));
  $('btn-mazo-volver').addEventListener('click', irAInicio);
  $('mazo-lista').addEventListener('click', e => {
    const quitar = e.target.closest('[data-quitar]');
    if (quitar) {
      const id = Number(quitar.dataset.quitar);
      estado.practicar = estado.practicar.filter(x => x !== id); guardar();
      pintarMazo();
      toast(`Quitaste "${palabraPorId(id).palabra}" de tu mazo.`);
      return;
    }
    const b = e.target.closest('[data-practicar]');
    if (b) practicarMazo(Number(b.dataset.practicar));
  });

  // ---------- 6. Lección ----------
  const AYUDA = {
    palabra: { eti: 'La palabra', ayuda: 'Escúchala y dila en voz alta.' },
    presente: { eti: 'Presente', ayuda: 'Lo que pasa normalmente o siempre.' },
    pasado: { eti: 'Pasado', ayuda: 'Algo que ya pasó y terminó.' },
    perfecto: { eti: 'Presente perfecto', ayuda: 'Algo que ya hiciste, hasta hoy. Se forma con have / has + participio.' },
    frase: { eti: 'Frase final', ayuda: 'Así la usarías en tu trabajo.' },
  };

  function formasClave(w) {
    return w.formas ? [w.formas.base, w.formas.tercera, w.formas.pasado, w.formas.participio, w.formas.gerundio] : [w.palabra];
  }

  function construirPasos(w) {
    const s = window.SENTENCES[estado.rol][w.id];
    const frase = { tipo: 'frase', texto: s.en, es: s.es, claves: formasClave(w) };
    if (!w.formas) {
      return [{ tipo: 'palabra', texto: w.palabra, es: w.traduccion, claves: [w.palabra] }, frase];
    }
    const f = w.formas;
    const pasadoUno = f.pasado.split('/')[0].trim();
    const yoPresente = f.base === 'be' ? 'am' : f.base;
    const pasadoExtra = f.base === 'be' ? 'I was · You were · They were' : `I ${f.pasado} · They ${f.pasado}`;
    return [
      { tipo: 'presente', texto: `She ${f.tercera}`, extra: `I ${yoPresente} · She ${f.tercera} · They ${f.base === 'be' ? 'are' : f.base}`, claves: [f.tercera] },
      { tipo: 'pasado', texto: `She ${pasadoUno}`, extra: pasadoExtra, claves: [pasadoUno] },
      { tipo: 'perfecto', texto: `She has ${f.participio}`, extra: `I have ${f.participio} · She has ${f.participio}`, claves: [f.participio] },
      frase,
    ];
  }

  const INTENTOS_PARA_CONTINUAR = 2;
  let leccion = null; // { palabra, pasos, paso, intentos, saltados, mazo }

  // Sin argumento sigue la ruta; con "mazo" practica desde Para practicar.
  function iniciarPalabra(mazo) {
    const w = mazo ? palabraPorId(mazo.cola[0]) : window.WORDS[estado.posicion % window.WORDS.length];
    leccion = { palabra: w, pasos: construirPasos(w), paso: 0, intentos: 0, saltados: [], mazo: mazo || null };
    $('l-palabra').textContent = w.palabra;
    $('l-traduccion').textContent = w.traduccion;
    $('leccion-progreso').textContent = mazo
      ? `Para practicar · ${mazo.total - mazo.cola.length + 1} de ${mazo.total}`
      : `Básico 1 · ${estado.posicion % window.WORDS.length + 1} de ${window.WORDS.length}`;
    $('fin').hidden = true;
    pintarPaso();
    mostrar('leccion');
  }

  function pintarPasos() {
    $('pasos').innerHTML = leccion.pasos.map((p, i) =>
      `<li class="${leccion.saltados.includes(i) ? 'saltado' : i < leccion.paso ? 'hecho' : i === leccion.paso ? 'actual' : ''}">${AYUDA[p.tipo].eti.replace('Presente perfecto', 'Perfecto').replace('Frase final', 'Frase')}</li>`
    ).join('');
  }

  // Resalta la palabra clave y, después de un intento, subraya lo que no se oyó.
  function pintarObjetivo(p, dichasOk) {
    const claves = p.claves.flatMap(c => c.split('/')).map(c => Matcher.normalizar(c).join(' ')).filter(Boolean);
    let k = 0;
    $('objetivo').innerHTML = p.texto.split(/(\s+)/).map(parte => {
      if (/^\s+$/.test(parte)) return parte;
      const norm = Matcher.normalizar(parte); const idx = k; k += norm.length;
      const n = norm.join(' ');
      const esClave = n && claves.some(c => n === c || n === c + 's' || c.split(' ').includes(n));
      let out = escapar(parte);
      if (esClave) out = `<mark>${out}</mark>`;
      if (dichasOk && norm.length && !dichasOk[idx]) out = `<span class="falto">${out}</span>`;
      return out;
    }).join('');
  }

  function pintarPaso() {
    detenerEscucha();
    const p = leccion.pasos[leccion.paso];
    leccion.intentos = 0;
    $('btn-saltar').hidden = true;
    pintarPasos();
    $('paso-eti').textContent = AYUDA[p.tipo].eti;
    $('paso-ayuda').textContent = AYUDA[p.tipo].ayuda;
    $('objetivo').classList.toggle('frase', p.tipo === 'frase');
    pintarObjetivo(p, null);
    $('objetivo-es').textContent = p.es || '';
    $('objetivo-es').hidden = !p.es;
    $('objetivo-extra').textContent = p.extra || '';
    $('feedback').hidden = true;
    $('paso-actual').hidden = false;
    document.querySelector('.acciones').hidden = false;
    $('btn-hablar').disabled = false;
    $('btn-hablar').classList.remove('ok', 'casi');
    $('btn-escuchar').disabled = false;
  }

  function avanzar() {
    leccion.paso++;
    if (leccion.paso >= leccion.pasos.length) terminarPalabra(); else pintarPaso();
  }

  // "Continuar por ahora": salta solo este paso y deja la palabra en Para practicar (D-024).
  function saltarPaso() {
    const id = leccion.palabra.id;
    if (!leccion.saltados.length) {
      const yaEstaba = estado.practicar.includes(id);
      if (!yaEstaba) estado.practicar.push(id);
      estado.aprendidas = estado.aprendidas.filter(x => x !== id);
      guardar();
      toast(yaEstaba
        ? `"${leccion.palabra.palabra}" sigue en tu mazo Para practicar.`
        : `Agregamos "${leccion.palabra.palabra}" a tu mazo Para practicar.`);
    }
    leccion.saltados.push(leccion.paso);
    avanzar();
  }
  $('btn-saltar').addEventListener('click', saltarPaso);

  function terminarPalabra() {
    const w = leccion.palabra;
    const { mazo } = leccion;
    const lograda = !leccion.saltados.length;
    const estabaEnMazo = estado.practicar.includes(w.id);
    if (lograda) {
      if (!estado.aprendidas.includes(w.id)) estado.aprendidas.push(w.id);
      estado.practicar = estado.practicar.filter(x => x !== w.id);
    }
    if (!mazo) estado.posicion = (estado.posicion + 1) % window.WORDS.length;
    guardar();
    leccion.paso = leccion.pasos.length;
    pintarPasos();
    $('paso-actual').hidden = true;
    $('feedback').hidden = true;
    $('btn-saltar').hidden = true;
    document.querySelector('.acciones').hidden = true;
    $('fin').classList.toggle('pendiente', !lograda);
    $('fin-titulo').textContent = lograda ? `¡Aprendiste "${w.palabra}"!` : '¡Sigues avanzando!';
    $('fin-sub').textContent = lograda
      ? `Ya cuenta en tus palabras aprendidas.${estabaEnMazo ? ' Salió de tu mazo Para practicar.' : ''}`
      : `"${w.palabra}" te espera en tu mazo Para practicar. Vuelve cuando quieras.`;
    $('btn-siguiente').textContent = !mazo ? 'Siguiente palabra' : mazo.cola.length > 1 ? 'Siguiente del mazo' : 'Ver mi mazo';
    $('fin').hidden = false;
    $('btn-siguiente').focus();
  }

  function siguiente() {
    const { mazo } = leccion;
    if (!mazo) return iniciarPalabra();
    const cola = mazo.cola.slice(1);
    if (cola.length) iniciarPalabra({ cola, total: mazo.total }); else irAMazo();
  }

  $('btn-volver').addEventListener('click', irAInicio);
  $('btn-fin-inicio').addEventListener('click', irAInicio);
  $('btn-siguiente').addEventListener('click', siguiente);

  // ---------- Audio (voz del navegador, provisional hasta decidir el pendiente #3) ----------
  function hablar(texto) {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = 'en-US'; u.rate = 0.9;
    speechSynthesis.speak(u);
  }
  $('btn-oir-palabra').addEventListener('click', () => hablar(leccion.palabra.palabra));
  $('btn-escuchar').addEventListener('click', () => hablar(leccion.pasos[leccion.paso].texto));

  // ---------- Micrófono (D-014) ----------
  const ERRORES = {
    'sin-soporte': { titulo: 'Tu navegador no puede escucharte', texto: 'Este navegador no tiene reconocimiento de voz, así que no podemos oír lo que dices.',
      pasos: ['Abre English for you en Google Chrome, Microsoft Edge o Safari.', 'Vuelve a esta palabra y toca "Repetir".'], reintentar: false },
    'sin-permiso': { titulo: 'Necesitamos permiso para usar el micrófono', texto: 'El navegador bloqueó el micrófono, por eso no pudimos escucharte.',
      pasos: ['Toca el ícono del candado o de ajustes al lado de la dirección de la página.', 'En "Micrófono", elige "Permitir".', 'Toca "Intentar de nuevo".'], reintentar: true },
    'sin-microfono': { titulo: 'No encontramos un micrófono', texto: 'Parece que no hay un micrófono conectado o que otra aplicación lo está usando.',
      pasos: ['Conecta tus audífonos con micrófono o revisa que el micrófono esté encendido.', 'Cierra otras apps que lo usen (por ejemplo, una videollamada).', 'Toca "Intentar de nuevo".'], reintentar: true },
    'sin-red': { titulo: 'Se perdió la conexión', texto: 'El reconocimiento de voz del navegador necesita internet para funcionar.',
      pasos: ['Revisa tu conexión a internet.', 'Toca "Intentar de nuevo".'], reintentar: true },
    'inseguro': { titulo: 'El micrófono no está disponible en esta dirección', texto: 'Los navegadores solo permiten el micrófono en páginas seguras.',
      pasos: ['Abre la app desde http://localhost o desde una dirección https.'], reintentar: false },
    'otro': { titulo: 'El micrófono no respondió', texto: 'Algo falló al intentar escucharte.',
      pasos: ['Recarga la página.', 'Si sigue pasando, prueba en Google Chrome.'], reintentar: true },
  };
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  // Para revisar el modal sin romper nada: ?simular=sin-soporte | sin-permiso | sin-microfono | sin-red
  const simulado = new URLSearchParams(location.search).get('simular');
  let reconociendo = null;

  function mostrarError(tipo) {
    const e = ERRORES[tipo] || ERRORES.otro;
    $('modal-titulo').textContent = e.titulo;
    $('modal-texto').textContent = e.texto;
    $('modal-pasos').innerHTML = e.pasos.map(p => `<li>${escapar(p)}</li>`).join('');
    $('modal-reintentar').hidden = !e.reintentar;
    $('modal').hidden = false;
    (e.reintentar ? $('modal-reintentar') : $('modal-cerrar')).focus();
  }
  function cerrarModal() { $('modal').hidden = true; $('btn-hablar').focus(); }
  $('modal-cerrar').addEventListener('click', cerrarModal);
  $('modal-reintentar').addEventListener('click', () => { cerrarModal(); escuchar(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('modal').hidden) cerrarModal(); });

  function estadoBoton(escuchando) {
    $('btn-hablar').classList.toggle('escuchando', escuchando);
    if (escuchando) $('btn-hablar').classList.remove('ok', 'casi');
    $('btn-hablar-texto').textContent = escuchando ? 'Te escucho…' : 'Repetir';
  }
  function detenerEscucha() {
    if (reconociendo) { try { reconociendo.abort(); } catch (e) { /* nada */ } }
    reconociendo = null; estadoBoton(false);
  }

  function mostrarResultado(r) {
    const p = leccion.pasos[leccion.paso];
    const fb = $('feedback'); fb.hidden = false;
    $('feedback-oido').textContent = r.texto ? `Escuchamos: "${r.texto}"` : '';
    if (r.aprobada) {
      fb.className = 'feedback ok';
      $('feedback-titulo').textContent = leccion.paso === leccion.pasos.length - 1 ? '¡Muy bien!' : '¡Muy bien! Vamos con el siguiente.';
      pintarObjetivo(p, null);
      $('btn-hablar').classList.add('ok');
      $('btn-hablar').disabled = true;
      $('btn-saltar').hidden = true;
      setTimeout(avanzar, 1100);
    } else {
      fb.className = 'feedback casi';
      $('btn-hablar').classList.add('casi');
      const clave = p.claves[0].split('/')[0].trim();
      $('feedback-titulo').textContent = !r.texto ? 'No alcanzamos a oírte. Inténtalo otra vez cuando quieras.'
        : r.tieneClave ? 'Casi. Escúchala otra vez e inténtalo de nuevo.' : `Casi. Intenta que se oiga bien "${clave}".`;
      pintarObjetivo(p, r.texto ? r.dichasOk : null);
      leccion.intentos++;
      if (leccion.intentos >= INTENTOS_PARA_CONTINUAR) $('btn-saltar').hidden = false;
    }
  }

  function escuchar() {
    if (simulado && ERRORES[simulado]) return mostrarError(simulado);
    if (!window.isSecureContext) return mostrarError('inseguro');
    if (!SR) return mostrarError('sin-soporte');
    if (reconociendo) return detenerEscucha();
    if ('speechSynthesis' in window) speechSynthesis.cancel();

    const p = leccion.pasos[leccion.paso];
    const rec = new SR();
    rec.lang = 'en-US'; rec.interimResults = false; rec.maxAlternatives = 3;
    let hubo = false;
    rec.onresult = ev => {
      hubo = true;
      const alternativas = Array.from(ev.results[0]).map(a => a.transcript);
      mostrarResultado(Matcher.evaluarAlternativas(p.texto, alternativas, p.claves));
    };
    rec.onerror = ev => {
      hubo = true;
      const mapa = { 'not-allowed': 'sin-permiso', 'service-not-allowed': 'sin-permiso', 'audio-capture': 'sin-microfono', 'network': 'sin-red' };
      if (ev.error === 'no-speech') mostrarResultado({ aprobada: false, texto: '' });
      else if (ev.error !== 'aborted') mostrarError(mapa[ev.error] || 'otro');
    };
    rec.onend = () => {
      if (!hubo && reconociendo === rec) mostrarResultado({ aprobada: false, texto: '' });
      if (reconociendo === rec) { reconociendo = null; estadoBoton(false); }
    };
    reconociendo = rec; estadoBoton(true);
    try { rec.start(); } catch (e) { reconociendo = null; estadoBoton(false); mostrarError('otro'); }
  }
  $('btn-hablar').addEventListener('click', escuchar);

  // ---------- Arranque ----------
  if (!estado.sesion) mostrar('login');
  else if (!estado.nivel) irANivel();
  else if (!estado.rol || !rolPorId(estado.rol)) irARol(false);
  else irAInicio();
})();
