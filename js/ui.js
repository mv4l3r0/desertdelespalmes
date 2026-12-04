(function(){
  var tipo = window.location.hash === "#geologia" ? "Geología" : "Flora",
      tabs = document.getElementById("tabs"),
      box = document.getElementById("especies");
  if(!tabs || !box) return;

  function draw(){
    var T = window.T || {};
    var L = window.L || function(v){ return v && typeof v === "object" ? (v[window.LANG || "es"] || v.es || "") : (v || ""); };
    tabs.innerHTML = "";
    ["Flora","Fauna","Geología"].forEach(function(t){
      var b = document.createElement("button");
      b.textContent = T[t.toLowerCase()] || t;
      b.setAttribute("aria-pressed", t === tipo);
      b.onclick = function(){ tipo = t; draw(); };
      tabs.appendChild(b);
    });
    box.innerHTML = "";
    (window.ESPECIES || []).filter(function(e){ return e.tipo === tipo; }).forEach(function(e){
      var a = document.createElement("article");
      var h2 = document.createElement("h2");
      h2.textContent = L(e.nombre);
      var p = document.createElement("p");
      p.textContent = L(e.texto);
      a.appendChild(h2);
      a.appendChild(p);
      box.appendChild(a);
    });
  }
  draw();
})();
