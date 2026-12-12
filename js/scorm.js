/* Conexión SCORM 1.2 (API de ejecución, RTE).
   Busca el objeto API en la jerarquía de ventanas; si no existe (el recurso se abre
   fuera de un LMS), guarda el avance en localStorage como respaldo. */
(function (w) {
  'use strict';
  var api = null, ok = false, PREF = 'lpd_scorm_';

  function buscar(win) {
    var n = 0;
    while (win && !win.API && win.parent && win.parent !== win && n < 10) { n++; win = win.parent; }
    return win && win.API ? win.API : null;
  }
  function localizar() {
    var a = null;
    try { a = buscar(w); } catch (e) { a = null; }
    if (!a && w.opener) { try { a = buscar(w.opener); } catch (e2) { a = null; } }
    return a;
  }
  function lsGet(k) { try { return w.localStorage.getItem(PREF + k) || ''; } catch (e) { return ''; } }
  function lsSet(k, v) { try { w.localStorage.setItem(PREF + k, String(v)); } catch (e) { /* sin almacenamiento */ } }

  w.ScormLab = {
    activo: false,
    iniciar: function () {
      api = localizar();
      if (api) { try { ok = String(api.LMSInitialize('')) === 'true'; } catch (e) { ok = false; } }
      this.activo = ok;
      return ok;
    },
    leer: function (k) {
      if (ok) { try { return String(api.LMSGetValue(k)); } catch (e) { /* cae al respaldo */ } }
      return lsGet(k);
    },
    escribir: function (k, v) {
      if (ok) { try { return String(api.LMSSetValue(k, String(v))) === 'true'; } catch (e) { return false; } }
      lsSet(k, v); return true;
    },
    guardar: function () { if (ok) { try { api.LMSCommit(''); } catch (e) { /* ignorar */ } } },
    terminar: function () { if (ok) { try { api.LMSFinish(''); } catch (e) { /* ignorar */ } ok = false; this.activo = false; } }
  };
})(window);
