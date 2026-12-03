(function(){
  var tipo = window.location.hash === "#geologia" ? "Geología" : "Flora",
      tabs = document.getElementById("tabs"),
      box = document.getElementById("especies"),
      inatCache = {};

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
      renderInatFigure(inatCache[cientifico], figElement, altText);
      return;
    }
    // 10217 = Comunitat Valenciana; 6774 = España (respaldo mediterráneo/ibérico)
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
            lugar: obs.place_guess || "Comunitat Valenciana"
          };
          inatCache[cientifico] = info;
          renderInatFigure(info, figElement, altText);
        }
      })
      .catch(function(){});
  }

  function renderInatFigure(info, figElement, altText){
    figElement.className = "";
    figElement.innerHTML = "";
    var img = document.createElement("img");
    img.src = info.src;
    img.alt = altText;
    img.loading = "lazy";
    img.decoding = "async";
    figElement.appendChild(img);

    var cap = document.createElement("figcaption");
    cap.textContent = [info.autor, info.licencia, "iNaturalist"].filter(Boolean).join(" · ");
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

      if(!e.foto && e.cientifico && e.tipo !== "Geología"){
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
