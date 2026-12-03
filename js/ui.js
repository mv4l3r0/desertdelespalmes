(function(){
  var tipo = window.location.hash === "#geologia" ? "Geología" : "Flora",
      tabs = document.getElementById("tabs"),
      box = document.getElementById("especies"),
      inatCache = {},
      commonsCache = {};

  if(!tabs || !box) return;

  function queryInatObs(cientifico, placeId){
    var url = "https://api.inaturalist.org/v1/observations?taxon_name=" + encodeURIComponent(cientifico) +
              "&place_id=" + placeId +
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
          return d2 && d2.results && d2.results[0];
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

  function fetchCommonsPhoto(query, figElement, altText){
    if(!query) return;
    if(commonsCache[query]){
      renderDynamicFigure(commonsCache[query], figElement, altText);
      return;
    }
    var url = "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=" +
              encodeURIComponent(query) +
              "&gsrnamespace=6&gsrlimit=5&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=800&format=json&origin=*";
    fetch(url)
      .then(function(r){ return r.json(); })
      .then(function(data){
        var pages = data && data.query && data.query.pages;
        if(!pages) return;
        var keys = Object.keys(pages).sort(function(a, b){
          return (pages[a].index || 0) - (pages[b].index || 0);
        });
        for(var i = 0; i < keys.length; i++){
          var p = pages[keys[i]];
          var ii = p && p.imageinfo && p.imageinfo[0];
          var imgUrl = ii && (ii.thumburl || ii.url);
          if(imgUrl && /\.(jpe?g|png|webp)(\?.*)?$/i.test(imgUrl)){
            var meta = ii.extmetadata || {};
            var rawArtist = meta.Artist && meta.Artist.value ? meta.Artist.value.replace(/<[^>]+>/g, "").trim() : "Wikimedia Commons";
            if(rawArtist.length > 42) rawArtist = rawArtist.slice(0, 40) + "…";
            var lic = meta.LicenseShortName && meta.LicenseShortName.value ? meta.LicenseShortName.value : "CC";
            var info = {
              src: imgUrl,
              autor: rawArtist,
              licencia: lic,
              fuente: "Wikimedia Commons"
            };
            commonsCache[query] = info;
            renderDynamicFigure(info, figElement, altText);
            break;
          }
        }
      })
      .catch(function(){});
  }

  function renderDynamicFigure(info, figElement, altText){
    figElement.className = "";
    figElement.innerHTML = "";
    var img = document.createElement("img");
    img.src = info.src;
    img.alt = altText;
    img.loading = "lazy";
    img.decoding = "async";
    figElement.appendChild(img);

    var cap = document.createElement("figcaption");
    cap.textContent = [info.autor, info.licencia, info.fuente].filter(Boolean).join(" · ");
    figElement.appendChild(cap);
  }

  function draw(){
    tabs.innerHTML = "";
    ["Flora","Fauna","Geología"].forEach(function(t){
      var b = document.createElement("button");
      b.textContent = T[t.toLowerCase()] || t;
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
    (window.ESPECIES || []).filter(function(e){ return e.tipo === tipo; }).forEach(function(e){
      var a = document.createElement("article");
      var nombreLocal = L(e.nombre);
      var fig = FIG(e.foto, nombreLocal);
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
        s.textContent = T.unv;
        a.appendChild(s);
      }

      if(e.commonsQuery){
        fetchCommonsPhoto(e.commonsQuery, fig, nombreLocal);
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
