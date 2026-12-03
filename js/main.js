
(function(){
  /* ===== single-source config — update the phone number here only ===== */
  var CONFIG = {
    phoneDisplay: "050-926-3836",
    phoneIntl: "972509263836",
    whatsappMessage: "שלום יואב, הגעתי דרך האתר של קליניקת איתן ואשמח לשמוע קצת יותר על הטיפול ולבדוק אפשרות לשיחת היכרות."
  };

  var waHref = "https://wa.me/" + CONFIG.phoneIntl + "?text=" + encodeURIComponent(CONFIG.whatsappMessage);
  document.querySelectorAll(".wa-link").forEach(function(a){ a.href = waHref; });
  document.querySelectorAll("#phoneLink,.phoneLinkFoot").forEach(function(a){
    a.textContent = CONFIG.phoneDisplay;
    a.href = "tel:" + CONFIG.phoneIntl;
  });

  /* header scroll state */
  var header = document.getElementById("siteHeader");
  function onScroll(){ header.classList.toggle("scrolled", window.scrollY > 12); }
  document.addEventListener("scroll", onScroll, { passive:true }); onScroll();

  /* mobile menu */
  var burger = document.getElementById("hamburgerBtn"), menu = document.getElementById("mobileMenu"), scrim = document.getElementById("menuScrim");
  function closeMenu(){ menu.classList.remove("open"); scrim.classList.remove("open"); burger.setAttribute("aria-expanded","false"); menu.inert = true; }
  function openMenu(){ menu.classList.add("open"); scrim.classList.add("open"); burger.setAttribute("aria-expanded","true"); menu.inert = false; }
  closeMenu();
  burger.addEventListener("click", function(){ menu.classList.contains("open") ? closeMenu() : openMenu(); });
  scrim.addEventListener("click", closeMenu);
  menu.querySelectorAll("a").forEach(function(a){ a.addEventListener("click", closeMenu); });
  document.addEventListener("keydown", function(e){ if(e.key === "Escape") closeMenu(); });

  /* certificate lightbox */
  var certData = [
    { cap: "תואר בוגר בהוראה (B.Ed.) · מכללת יעקב הרצוג להכשרת מורים · 2011" },
    { cap: "רישיון לעיסוק בהוראה · משרד החינוך · 2011" },
    { cap: "תואר מוסמך בחינוך (M.Ed.) · הרצוג קולג' · 2019" },
    { cap: "תעודת סיום — פסיכותרפיה אינטגרטיבית יהודית · מכון אבולעפיה · 2023–2026" }
  ];
  var thumbs = document.querySelectorAll(".cert-thumb");
  var lb = document.getElementById("lightbox"), lbImg = document.getElementById("lbImg"), lbCap = document.getElementById("lbCap");
  var lbClose = document.getElementById("lbClose"), lbPrev = document.getElementById("lbPrev"), lbNext = document.getElementById("lbNext");
  var lbIndex = 0, lastFocused = null;

  function renderLb(){
    var img = thumbs[lbIndex].querySelector("img");
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = certData[lbIndex].cap;
  }
  function openLb(i, trigger){
    lbIndex = i; lastFocused = trigger || document.activeElement;
    renderLb();
    lb.classList.add("open");
    lbClose.focus();
    document.addEventListener("keydown", onLbKey);
  }
  function closeLb(){
    lb.classList.remove("open");
    document.removeEventListener("keydown", onLbKey);
    if(lastFocused) lastFocused.focus();
  }
  function onLbKey(e){
    if(e.key === "Escape") closeLb();
    else if(e.key === "ArrowLeft"){ lbIndex = (lbIndex + 1) % thumbs.length; renderLb(); }
    else if(e.key === "ArrowRight"){ lbIndex = (lbIndex - 1 + thumbs.length) % thumbs.length; renderLb(); }
  }
  thumbs.forEach(function(t, i){ t.addEventListener("click", function(){ openLb(i, t); }); });
  lbClose.addEventListener("click", closeLb);
  lb.addEventListener("click", function(e){ if(e.target === lb) closeLb(); });
  lbNext.addEventListener("click", function(){ lbIndex = (lbIndex + 1) % thumbs.length; renderLb(); });
  lbPrev.addEventListener("click", function(){ lbIndex = (lbIndex - 1 + thumbs.length) % thumbs.length; renderLb(); });

  /* reveal on scroll */
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold:0.12 });
  document.querySelectorAll(".reveal").forEach(function(el){ io.observe(el); });
  document.getElementById("creditYear").textContent = new Date().getFullYear();

  /* Local video: media loads on demand, native controls remain available. */
  var frame = document.getElementById("treatmentVideo");
  if(frame){
    var video = frame.querySelector("video");
    var play = frame.querySelector(".video-play");
    play.hidden = false;
    video.controls = false;
    play.addEventListener("click", function(){
      play.hidden = true;
      video.controls = true;
      video.focus();
      var promise = video.play();
      if(promise && promise.catch) promise.catch(function(){ video.controls = true; });
    });
  }
})();
