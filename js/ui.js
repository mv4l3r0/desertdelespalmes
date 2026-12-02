(function(){
  var tipo = "Flora",
      tabs = document.getElementById("tabs"),
      box = document.getElementById("especies"),
      inatCache = {};

  if(!tabs || !box) return;

  function fetchInatPhoto(cientifico, figElement, altText){
    if(!cientifico) return;
    if(inatCache[cientifico]){
      renderInatFigure(inatCache[cientifico], figElement, altText);
      return;
    }
    var url = "https://api.inaturalist.org/v1/taxa?q=" + encodeURIComponent(cientifico) + "&rank=species&per_page=1";
    fetch(url)
      .then(function(r){ return r.json(); })
      .then(function(data){
        var taxon = data && data.results && data.results[0];
        var photo = taxon && taxon.default_photo;
        if(photo && photo.medium_url){
          var info = {
            src: photo.medium_url,
            autor: photo.attribution || "iNaturalist",
            licencia: photo.license_code ? photo.license_code.toUpperCase() : ""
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
    ["Flora","Fauna"].forEach(function(t){
      var b = document.createElement("button");
      b.textContent = T[t.toLowerCase()];
      b.setAttribute("aria-pressed", t === tipo);
      b.onclick = function(){ tipo = t; draw(); };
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

      var sci = document.createElement("p");
      sci.className = "sci";
      sci.textContent = e.cientifico;

      var desc = document.createElement("p");
      desc.textContent = L(e.texto);

      a.appendChild(h2);
      a.appendChild(sci);
      a.appendChild(desc);

      if(e.estado !== "verificado"){
        var s = document.createElement("span");
        s.className = "estado";
        s.textContent = T.unv;
        a.appendChild(s);
      }

      if(!e.foto && e.cientifico){
        fetchInatPhoto(e.cientifico, fig, nombreLocal + " (" + e.cientifico + ")");
      }

      box.appendChild(a);
    });
  }

  draw();
})();
