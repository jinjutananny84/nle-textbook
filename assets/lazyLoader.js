/* NLE Textbook — On-Demand Lazy Module Loader (loads heavy feature bundles only when opened) */
(function () {
  var VER = window.NLE_ASSET_VER || '252';
  var BUNDLES = {
    pokedrug: {
      css: ['assets/pharmamon/pharmamon.css'],
      js: [
        'assets/pharmamon/antibioticsData.js',
        'assets/pharmamon/respiratoryData.js',
        'assets/pharmamon/cnsData.js',
        'assets/pharmamon/reproEndocrineData.js',
        'assets/pharmamon/mskImmunoHemeData.js',
        'assets/pharmamon/giHepatobiliaryData.js',
        'assets/pharmamon/topicalAntidotesPeriOpData.js',
        'assets/pharmamon/pharmamonEnrichData.js',
        'assets/pharmamon/pokedrugSplitData.js',
        'assets/pharmamon/pokedrugSplitArt.js',
        'assets/pharmamon/pharmamonArt.js',
        'assets/pharmamon/pharmamonMap.js',
        'assets/pharmamon/pharmamonView.js'
      ]
    },
    doctor: {
      css: ['assets/doctor-mode/doctorMode.css'],
      js: [
        'assets/doctor-mode/doctorModeArt.js',
        'assets/doctor-mode/doctorModeArtP25.js',
        'assets/doctor-mode/neuroCardsData.js',
        'assets/doctor-mode/mskCardsData.js',
        'assets/doctor-mode/hemeIdCardsData.js',
        'assets/doctor-mode/cardioRespCardsData.js',
        'assets/doctor-mode/giRenalCardsData.js',
        'assets/doctor-mode/pedsCardsData.js',
        'assets/doctor-mode/doctorModeData.js',
        'assets/doctor-mode/doctorModeMap.js',
        'assets/doctor-mode/doctorDiffRoom.js',
        'assets/doctor-mode/doctorEnrichData.js',
        'assets/doctor-mode/doctorModeView.js'
      ]
    },
    kissnie: {
      css: ['assets/kissnie/kissnie.css'],
      js: ['assets/kissnie/kissnieView.js']
    },
    theBone: {
      css: ['assets/the-bone/theBone.css'],
      js: ['assets/the-bone/theBoneData.js', 'assets/the-bone/theBoneView.js']
    },
    single: {
      css: ['assets/single/single.css'],
      js: ['assets/single/singleData.js', 'assets/single/singleView.js']
    },
    alveole: {
      css: ['assets/alveole/alveole.css'],
      js: ['assets/alveole/alveoleData.js', 'assets/alveole/alveoleView.js']
    },
    binge: {
      css: ['assets/binge/binge.css'],
      js: ['assets/binge/bingeData.js', 'assets/binge/bingeView.js']
    },
    ten: {
      css: ['assets/ten/ten.css'],
      js: ['assets/ten/tenData.js', 'assets/ten/tenView.js']
    },
    babie: {
      css: ['assets/babie/babie.css'],
      js: ['assets/babie/babieData.js', 'assets/babie/babieView.js']
    },
    ariel: {
      css: ['assets/ariel/ariel.css'],
      js: ['assets/ariel/arielData.js', 'assets/ariel/arielView.js']
    },
    raydie: {
      css: ['assets/raydie/raydie.css'],
      js: ['assets/raydie/raydieData.js', 'assets/raydie/raydieArt.js', 'assets/raydie/raydieView.js']
    },
    nukie: {
      css: ['assets/nukie/nukie.css'],
      js: ['assets/nukie/nukieData.js', 'assets/nukie/nukieCases.js', 'assets/nukie/nukieArt.js', 'assets/nukie/nukieView.js']
    },
    antibiotie: {
      css: ['assets/antibiotie/antibiotie.css'],
      js: [
        'assets/antibiotie/antibiotieData.js',
        'assets/antibiotie/antibiotieCases.js',
        'assets/antibiotie/antibiotieArt.js',
        'assets/antibiotie/antibiotieWard.js',
        'assets/antibiotie/antibiotieBattle.js',
        'assets/antibiotie/antibiotieView.js'
      ]
    },
    defizuzy: {
      css: ['assets/defizuzy/defizuzy.css'],
      js: ['assets/defizuzy/defizuzyView.js']
    },
    meq: {
      css: ['assets/meq/meq.css'],
      js: [
        'assets/meq/meqArt.js',
        'assets/meq/meqGemini.js',
        'assets/meq/meqSearchView.js',
        'assets/meq/meqTrailView.js',
        'assets/meq/meqQuestView.js'
      ]
    }
  };

  var _promises = {};
  var _loaded = {};
  var _cssAdded = {};

  function withVer(url) {
    return url + (url.indexOf('?') >= 0 ? '&' : '?') + 'v=' + VER;
  }

  function loadCSS(href) {
    if (_cssAdded[href]) return Promise.resolve();
    _cssAdded[href] = true;
    return new Promise(function (resolve) {
      var link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = withVer(href);
      link.onload = resolve;
      link.onerror = resolve;
      document.head.appendChild(link);
    });
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = withVer(src);
      s.async = false;
      s.onload = resolve;
      s.onerror = function () { reject(new Error('Failed to load ' + src)); };
      document.body.appendChild(s);
    });
  }

  function loadBundle(name) {
    if (_loaded[name]) return Promise.resolve();
    if (_promises[name]) return _promises[name];
    var b = BUNDLES[name];
    if (!b) return Promise.resolve();

    var cssP = Promise.all((b.css || []).map(loadCSS));
    var jsP = (b.js || []).reduce(function (chain, src) {
      return chain.then(function () { return loadScript(src); });
    }, Promise.resolve());

    _promises[name] = Promise.all([cssP, jsP]).then(function () {
      _loaded[name] = true;
    }).catch(function (err) {
      delete _promises[name];
      throw err;
    });
    return _promises[name];
  }

  window.NLE_LOAD = loadBundle;
  window.NLE_IS_LOADED = function (name) { return !!_loaded[name]; };
  window.NLE_BUNDLES = BUNDLES;
})();
