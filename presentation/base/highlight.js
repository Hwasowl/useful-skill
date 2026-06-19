/* ================================================================
   Code Highlight — DOM API 기반 구문 하이라이팅
   innerHTML 대신 createElement + textContent 사용하여
   HTML 이스케이프 문제를 원천 차단
   ================================================================ */

(function() {
  'use strict';

  // ---- 언어별 키워드/타입 사전 ----
  var LANGS = {
    kotlin: {
      kw: new Set(['fun','val','var','return','suspend','try','catch','class','object','data','sealed','enum','when','if','else','for','while','do','in','is','as','by','companion','override','private','public','protected','internal','abstract','open','final','import','package','typealias','interface','throw','null','true','false','this','super','it','async','await','coroutineScope','supervisorScope','withTimeout','withTimeoutOrNull','withContext','launch','runBlocking']),
      ty: new Set(['String','Int','Long','Double','Float','Boolean','Unit','Any','List','Map','Set','Deferred','Mono','Flow','Flux','CoroutineContext','CoroutineScope','Job','SupervisorJob','Dispatchers','TimeoutCancellationException','Exception','Result','Continuation'])
    },
    java: {
      kw: new Set(['public','private','protected','static','final','abstract','class','interface','extends','implements','return','void','new','if','else','for','while','do','switch','case','break','continue','try','catch','finally','throw','throws','import','package','this','super','null','true','false','synchronized','volatile','transient','instanceof','default','enum','assert','var']),
      ty: new Set(['String','Integer','Long','Double','Float','Boolean','Object','List','Map','Set','Optional','CompletableFuture','Stream','Supplier','Consumer','Function','Predicate','Exception','RuntimeException','Thread','Runnable','Callable','Future'])
    },
    typescript: {
      kw: new Set(['const','let','var','function','return','if','else','for','while','do','switch','case','break','continue','try','catch','finally','throw','import','export','from','default','class','extends','implements','interface','type','enum','async','await','new','this','super','null','undefined','true','false','typeof','instanceof','in','of','as','is','keyof','readonly','abstract','static','private','public','protected','yield','void','never','any','unknown']),
      ty: new Set(['string','number','boolean','object','Array','Map','Set','Promise','Record','Partial','Required','Pick','Omit','Exclude','Extract','NonNullable','ReturnType','Parameters','Awaited','Response','Request','Error','Date','RegExp','Symbol','BigInt'])
    },
    python: {
      kw: new Set(['def','return','if','elif','else','for','while','break','continue','try','except','finally','raise','import','from','as','class','with','yield','lambda','pass','assert','del','global','nonlocal','True','False','None','and','or','not','in','is','async','await']),
      ty: new Set(['str','int','float','bool','list','dict','set','tuple','bytes','bytearray','range','type','object','Exception','ValueError','TypeError','KeyError','IndexError','AttributeError','Optional','Union','List','Dict','Set','Tuple','Any','Callable','Generator','Iterator','Coroutine'])
    }
  };

  // 토큰화 정규식
  var TOKEN_RE = /"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`|[a-zA-Z_@]\w*|\d+(?:\.\d+)?|[{}()\[\]<>.,;:=+\-*\/?!&|]+|\s+/g;

  /**
   * 코드를 <pre> 요소에 DOM 기반으로 하이라이팅하여 렌더링
   * @param {HTMLPreElement} pre - 대상 <pre> 요소
   * @param {string} code - 소스 코드 문자열
   * @param {string} lang - 언어 키 (kotlin, java, typescript, python)
   */
  function renderCode(pre, code, lang) {
    pre.textContent = '';
    var dict = LANGS[lang] || LANGS.kotlin;
    var kwSet = dict.kw;
    var tySet = dict.ty;
    var lines = code.split('\n');

    lines.forEach(function(line, li) {
      if (li > 0) pre.appendChild(document.createTextNode('\n'));

      var trimmed = line.trimStart();

      // 전체 주석 라인
      if (trimmed.startsWith('//') || trimmed.startsWith('#')) {
        var indent = line.slice(0, line.length - trimmed.length);
        if (indent) pre.appendChild(document.createTextNode(indent));
        span(pre, trimmed, '--sc', true);
        return;
      }

      // 인라인 주석 분리
      var main = line, comment = '';
      var ci = line.indexOf('//');
      if (ci < 0) ci = (lang === 'python') ? line.indexOf(' #') : -1;
      if (ci >= 0) { main = line.slice(0, ci); comment = line.slice(ci); }

      // 토큰화
      var tokens = main.match(TOKEN_RE) || [];
      for (var i = 0; i < tokens.length; i++) {
        var t = tokens[i];
        if (t.startsWith('"') || t.startsWith("'") || t.startsWith('`')) {
          span(pre, t, '--ss');
        } else if (t.startsWith('@')) {
          span(pre, t, '--snum');
        } else if (kwSet.has(t)) {
          span(pre, t, '--sk', false, true);
        } else if (tySet.has(t)) {
          span(pre, t, '--st');
        } else if (/^\d/.test(t)) {
          span(pre, t, '--snum');
        } else if (/^[a-zA-Z_]\w*$/.test(t) && tokens[i+1] && tokens[i+1].startsWith('(')) {
          span(pre, t, '--sn');
        } else if (/^[{}()\[\]<>.,;:=+\-*\/?!&|]+$/.test(t)) {
          span(pre, t, '--so');
        } else {
          pre.appendChild(document.createTextNode(t));
        }
      }

      // 인라인 주석
      if (comment) {
        span(pre, comment, '--sc', true);
      }
    });
  }

  function span(parent, text, colorVar, italic, bold) {
    var s = document.createElement('span');
    s.style.color = 'var(' + colorVar + ')';
    if (italic) s.style.fontStyle = 'italic';
    if (bold) s.style.fontWeight = '500';
    s.textContent = text;
    parent.appendChild(s);
  }

  // ---- 자동 초기화 ----
  // data-code="변수명" data-lang="kotlin" 속성이 있는 <pre> 요소를 자동 렌더링
  // 코드 데이터는 window.__CODE__ 객체에 미리 정의되어 있어야 함
  document.querySelectorAll('pre[data-code]').forEach(function(pre) {
    var key = pre.dataset.code;
    var lang = pre.dataset.lang || 'kotlin';
    var code = (window.__CODE__ && window.__CODE__[key]) || '';
    if (code) renderCode(pre, code, lang);
  });

  // 전역 노출 (수동 호출용)
  window.renderCode = renderCode;

})();
