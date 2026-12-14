// Compara lo que dijo la persona con la oración esperada (D-014).
// Regla aprobada por la autora: se acepta si dice la palabra clave y al menos 7 de cada 10 palabras.
(function (root) {
  const UMBRAL = 0.7;

  const NUMEROS = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve',
    'thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];

  function normalizar(texto) {
    return String(texto || '')
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/-/g, ' ')
      .replace(/[^a-z0-9' ]+/g, ' ')
      .replace(/'/g, '')
      .split(/\s+/)
      .filter(Boolean)
      .map(t => {
        const n = NUMEROS.indexOf(t);
        return n >= 0 ? String(n) : t;
      });
  }

  // Palabras de la oración esperada que aparecen, en orden, en lo que se dijo.
  function palabrasEnOrden(esperadas, dichas) {
    const m = esperadas.length, n = dichas.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = esperadas[i - 1] === dichas[j - 1]
          ? dp[i - 1][j - 1] + 1
          : Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
    // Reconstruye qué palabras esperadas sí se dijeron.
    const dichasOk = new Array(m).fill(false);
    let i = m, j = n;
    while (i > 0 && j > 0) {
      if (esperadas[i - 1] === dichas[j - 1]) { dichasOk[i - 1] = true; i--; j--; }
      else if (dp[i - 1][j] >= dp[i][j - 1]) i--;
      else j--;
    }
    return { total: dp[m][n], dichasOk };
  }

  function contieneSecuencia(tokens, buscada) {
    if (!buscada.length) return false;
    for (let i = 0; i + buscada.length <= tokens.length; i++) {
      let ok = true;
      for (let k = 0; k < buscada.length; k++) {
        const a = tokens[i + k], b = buscada[k];
        const ultimo = k === buscada.length - 1;
        if (!(a === b || (ultimo && (a === b + 's' || a === b + 'es')))) { ok = false; break; }
      }
      if (ok) return true;
    }
    return false;
  }

  // formasClave: la palabra y sus formas verbales, p. ej. ["leave","leaves","left","leaving"].
  function evaluar(esperada, dicha, formasClave) {
    const esp = normalizar(esperada);
    const dic = normalizar(dicha);
    const { total, dichasOk } = palabrasEnOrden(esp, dic);
    const proporcion = esp.length ? total / esp.length : 0;
    const formas = (formasClave || [])
      .flatMap(f => String(f).split('/'))
      .map(f => normalizar(f))
      .filter(f => f.length);
    const tieneClave = formas.length === 0 || formas.some(f => contieneSecuencia(dic, f));
    return {
      aprobada: tieneClave && proporcion >= UMBRAL,
      proporcion,
      tieneClave,
      palabrasDichas: total,
      palabrasEsperadas: esp.length,
      dichasOk,
    };
  }

  // Elige el mejor resultado entre las alternativas que devuelve el reconocimiento de voz.
  function evaluarAlternativas(esperada, alternativas, formasClave) {
    let mejor = null, mejorTexto = '';
    for (const alt of alternativas) {
      const r = evaluar(esperada, alt, formasClave);
      if (!mejor || (r.aprobada && !mejor.aprobada) || (r.aprobada === mejor.aprobada && r.proporcion > mejor.proporcion)) {
        mejor = r; mejorTexto = alt;
      }
    }
    return Object.assign({ texto: mejorTexto }, mejor);
  }

  const api = { UMBRAL, normalizar, evaluar, evaluarAlternativas };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Matcher = api;
})(typeof window !== 'undefined' ? window : globalThis);
