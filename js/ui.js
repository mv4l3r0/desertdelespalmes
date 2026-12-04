(function(){
  var tipo = window.location.hash === "#geologia" ? "Geología" : "Flora",
      tabs = document.getElementById("tabs"),
      box = document.getElementById("especies"),
      inatCache = {},
      commonsCache = {};

  if(!tabs || !box) return;

  function T(k){
    var d = window.T || (window.I18N && window.I18N[window.LANG || "es"]) || {};
    return d[k] || k;
  }

  function L(v){
    if(window.L) return window.L(v);
    if(v && typeof v === "object") return v[window.LANG || "es"] || v.es || "";
    return v || "";
  }

  function FIG(f, alt){
    if(window.FIG) return window.FIG(f, alt);
    var g = document.createElement("figure");
    g.className = "ph";
    g.textContent = T("nophoto") || "Foto pendiente";
    return g;
  }

  function queryInatObs(cientifico, placeId){
    var url = "https://api.inaturalist.org/v1/observations?taxon_name=" + encodeURIComponent(cientifico) +
              (placeId ? "&place_id=" + placeId : "") +
              "&quality_grade=research&photos=true&order_by=votes&per_page=1";
    return fetch(url).then(function(r){ return r.json(); });
  }

  function fetchInatPhoto(cientifico, figElement, altText){
    if(!cientifico) return;
    if(inatCache[cientifico]){
      renderDynamicFigure(inatCache[cientifico], figElement, altText);
      return;
    }
    queryInatObs(cientifico, 10217)
      .then(function(data){
        var obs = data && data.results && data.results[0];
        if(obs && obs.photos && obs.photos[0]) return obs;
        return queryInatObs(cientifico, 6774).then(function(d2){
          var obs2 = d2 && d2.results && d2.results[0];
          if(obs2 && obs2.photos && obs2.photos[0]) return obs2;
          return queryInatObs(cientifico, null).then(function(d3){
            return d3 && d3.results && d3.results[0];
          });
        });
      })
      .then(function(obs){
        var photo = obs && obs.photos && obs.photos[0];
        if(photo && photo.url){
          var info = {
            src: photo.url.replace("square", "medium"),
            autor: (obs.user && (obs.user.name || obs.user.login)) || photo.attribution || "iNaturalist",
            licencia: photo.license_code ? photo.license_code.toUpperCase() : "",
            fuente: "iNaturalist"
          };
          inatCache[cientifico] = info;
          renderDynamicFigure(info, figElement, altText);
        }
      })
      .catch(function(){});
  }

  function extractFileTitle(query, credito){
    if(credito && credito.url){
      var m = credito.url.match(/\/wiki\/(File:[^?#]+)/i);
      if(m && m[1]){
        try { return decodeURIComponent(m[1]).replace(/_/g, " "); }
        catch(e) { return m[1].replace(/_/g, " "); }
      }
    }
    if(query && /^File:/i.test(query.trim())){
      return query.trim().replace(/_/g, " ");
    }
    return null;
  }

  function fetchCommonsPhoto(query, figElement, altText, credito){
    if(!query) return;
    var exactTitle = extractFileTitle(query, credito);
    var cacheKey = (exactTitle || query) + (credito && credito.autor ? "|" + credito.autor : "");
    if(commonsCache[cacheKey]){
      renderDynamicFigure(commonsCache[cacheKey], figElement, altText);
      return;
    }

    var apiUrl = exactTitle
      ? "https://commons.wikimedia.org/w/api.php?action=query&titles=" +
        encodeURIComponent(exactTitle) +
        "&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=800&format=json&origin=*"
      : "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=" +
        encodeURIComponent(query) +
        "&gsrnamespace=6&gsrlimit=5&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=800&format=json&origin=*";

    fetch(apiUrl)
      .then(function(r){ return r.json(); })
      .then(function(data){
        var pages = data && data.query && data.query.pages;
        if(!pages) return;
        var keys = Object.keys(pages).sort(function(a, b){
          return (pages[a].index || 0) - (pages[b].index || 0);
        });
        for(var i = 0; i < keys.length; i++){
          var p = pages[keys[i]];
          if(!p || p.missing !== undefined) continue;
          var ii = p.imageinfo && p.imageinfo[0];
          var imgUrl = ii && (ii.thumburl || ii.url);
          if(imgUrl && /\.(jpe?g|png|webp)(\?.*)?$/i.test(imgUrl)){
            var meta = ii.extmetadata || {};
            var rawArtist = meta.Artist && meta.Artist.value ? meta.Artist.value.replace(/<[^>]+>/g, "").trim() : "Wikimedia Commons";
            if(!credito && rawArtist.length > 42) rawArtist = rawArtist.slice(0, 40) + "…";
            var lic = meta.LicenseShortName && meta.LicenseShortName.value ? meta.LicenseShortName.value : "CC";
            var info = {
              src: imgUrl,
              autor: (credito && credito.autor) || rawArtist,
              licencia: (credito && credito.licencia) || lic,
              fuente: "Wikimedia Commons",
              enlace: (credito && credito.url) || ("https://commons.wikimedia.org/wiki/" + encodeURIComponent(p.title.replace(/ /g, "_")))
            };
            commonsCache[cacheKey] = info;
            renderDynamicFigure(info, figElement, altText);
            break;
          }
        }
      })
      .catch(function(){});
  }

  function renderDynamicFigure(info, figElement, altText){
    if(!figElement || !info || !info.src) return;
    figElement.className = "";
    figElement.innerHTML = "";
    var img = document.createElement("img");
    img.src = info.src;
    img.alt = altText;
    img.loading = "lazy";
    img.decoding = "async";
    figElement.appendChild(img);

    var cap = document.createElement("figcaption");
    var textoCredito = [info.autor, info.licencia, info.fuente].filter(Boolean).join(" · ");
    if(info.enlace){
      var a = document.createElement("a");
      a.href = info.enlace;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = textoCredito;
      cap.appendChild(a);
    } else {
      cap.textContent = textoCredito;
    }
    figElement.appendChild(cap);
  }

  function draw(){
    tabs.innerHTML = "";
    ["Flora","Fauna","Geología"].forEach(function(t){
      var b = document.createElement("button");
      b.textContent = T(t.toLowerCase()) || t;
      b.setAttribute("aria-pressed", t === tipo);
      b.onclick = function(){
        tipo = t;
        if(t === "Geología") history.replaceState(null, "", "#geologia");
        else if(window.location.hash === "#geologia") history.replaceState(null, "", window.location.pathname);
        draw();
      };
      tabs.appendChild(b);
    });

    box.innerHTML = "";
    var lista = Array.isArray(window.ESPECIES) ? window.ESPECIES : [];
    lista.filter(function(e){ return e.tipo === tipo; }).forEach(function(e){
      var a = document.createElement("article");
      var nombreLocal = L(e.nombre);
      var fotoObj = typeof e.foto === "string" ? { src: e.foto } : e.foto;
      var fig = FIG(fotoObj, nombreLocal);
      a.appendChild(fig);

      var h2 = document.createElement("h2");
      h2.textContent = nombreLocal.charAt(0).toUpperCase() + nombreLocal.slice(1);
      a.appendChild(h2);

      if(e.cientifico){
        var sci = document.createElement("p");
        sci.className = "sci";
        sci.textContent = e.cientifico;
        a.appendChild(sci);
      }

      var desc = document.createElement("p");
      desc.textContent = L(e.texto);
      a.appendChild(desc);

      if(e.estado !== "verificado"){
        var s = document.createElement("span");
        s.className = "estado";
        s.textContent = T("unv") || "Por verificar";
        a.appendChild(s);
      }

      if(e.commonsQuery){
        fetchCommonsPhoto(e.commonsQuery, fig, nombreLocal, e.credito);
      } else if(!e.foto && e.cientifico && e.tipo !== "Geología"){
        fetchInatPhoto(e.cientifico, fig, nombreLocal + " (" + e.cientifico + ")");
      }

      box.appendChild(a);
    });
  }

  window.addEventListener("hashchange", function(){
    if(window.location.hash === "#geologia" && tipo !== "Geología"){
      tipo = "Geología";
      draw();
    }
  });

  draw();
})();
