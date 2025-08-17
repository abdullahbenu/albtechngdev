// Founder modal controls
function openFounderModal(){ document.getElementById("founderModal").style.display="flex"; document.body.classList.add("no-scroll"); }
function closeFounderModal(){ document.getElementById("founderModal").style.display="none"; document.body.classList.remove("no-scroll"); }
window.addEventListener("click", (e) => { const m = document.getElementById("founderModal"); if(e.target===m) closeFounderModal(); });
window.addEventListener("keydown", (e) => { if (e.key==="Escape") closeFounderModal(); });

// Build & populate gallery items (placeholders ready to swap)
const gallery = document.getElementById("gallery");
const items = [
  {cat:'web', title:'E-commerce Website', href:'https://images.unsplash.com/photo-1522199710521-72d69614c702?w=1600', thumb:'https://images.unsplash.com/photo-1522199710521-72d69614c702?w=800', icon:'fa-globe', cap:'E-commerce Website for Lagos Fashion Brand', desc:'Full responsive design, secure payments, SEO optimized.', link:'#'},
  {cat:'web', title:'Corporate Website', href:'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1600', thumb:'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800', icon:'fa-globe', cap:'Corporate Website for Oil & Gas Firm', desc:'Sleek design with service catalog & inquiry forms.', link:'#'},
  {cat:'design', title:'Brand Identity', href:'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=1600', thumb:'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=800', icon:'fa-paint-brush', cap:'Brand Identity for Startup', desc:'Logo, color palette, typography, brand guidelines.', link:'#'},
  {cat:'design', title:'Promotion Kit', href:'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=1600', thumb:'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=800', icon:'fa-paint-brush', cap:'Event Promotion Kit', desc:'Flyers, banners, and social media graphics.', link:'#'},
  {cat:'security', title:'Penetration Testing', href:'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=1600', thumb:'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=800', icon:'fa-shield-halved', cap:'Penetration Testing for Fintech App', desc:'Found & patched vulnerabilities, improved compliance.', link:'#'},
  {cat:'security', title:'Monitoring Dashboard', href:'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=1600', thumb:'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=800', icon:'fa-shield-halved', cap:'Security Monitoring Dashboard', desc:'Live alerts & incident tracking.', link:'#'},
  // videos autoplay in lightbox (do not autoplay as thumbnails)
  {cat:'apps', title:'Inventory App', href:'https://player.vimeo.com/external/310082892.sd.mp4?s=7a2b2c9b0a2f9c4b7a0b6c4d0f5a1c02e2c2bdbb&profile_id=164', thumb:'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800', icon:'fa-mobile-screen', cap:'Inventory Management App', desc:'Cloud-based solution with real-time analytics.', link:'#', video:true},
  {cat:'apps', title:'POS Upgrade', href:'https://player.vimeo.com/external/310082878.sd.mp4?s=f3a1ef3b6f8a2f9d38a3a6bb0b4cea3b1f7f8c6c&profile_id=164', thumb:'https://images.unsplash.com/photo-1556742031-c6961e8560b0?w=800', icon:'fa-mobile-screen', cap:'POS Software Upgrade', desc:'Enhanced user interface & transaction speed.', link:'#', video:true}
];

// render gallery HTML
function renderGallery(){
  gallery.innerHTML = items.map(it => `
    <article class="card" data-category="${it.cat}">
      <a href="${it.href}" data-title="${it.title}" data-desc="${it.desc}" data-link="${it.link}" ${it.video?'data-video="true"':''}>
        <img src="${it.thumb}" alt="${it.title}" />
        <div class="overlay"><span class="tag"><i class="fa-solid ${it.icon}"></i> ${it.cat[0].toUpperCase()+it.cat.slice(1)}</span><h4>${it.title}</h4></div>
      </a>
      <p class="caption">${it.cap}</p>
    </article>
  `).join('');
}
renderGallery();

// filtering
const filterBtns = document.querySelectorAll(".filter-btn");
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const cat = btn.dataset.filter;
    document.querySelectorAll(".gallery .card").forEach(card => {
      const show = cat === "all" || card.dataset.category === cat;
      card.style.display = show ? "" : "none";
    });
  });
});

// View More (show first 6)
const viewBtn = document.getElementById("viewMoreBtn");
if(viewBtn){
  const MAX_VISIBLE = 6;
  const itemsNode = () => Array.from(document.querySelectorAll(".gallery .card"));
  const hideExtra = () => itemsNode().forEach((c,i)=> c.style.display = i < MAX_VISIBLE ? "" : "none");
  hideExtra();
  viewBtn.addEventListener("click", () => { itemsNode().forEach(c=> c.style.display=""); viewBtn.style.display="none"; });
}

// Lightbox
const lightbox = document.createElement("div");
lightbox.id = "lightbox";
lightbox.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.85);display:none;align-items:center;justify-content:center;z-index:9999;padding:1rem;";
lightbox.innerHTML = `
  <div style="max-width:1100px;width:100%;position:relative">
    <button id="lbClose" aria-label="Close" style="position:absolute;right:.5rem;top:.5rem;background:transparent;border:0;font-size:1.8rem;color:#fff;cursor:pointer">
      <i class="ri-close-line"></i>
    </button>
    <div id="lbMediaWrap" style="display:grid;place-items:center;background:#111;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,.12)"></div>
    <div id="lbCaption" style="color:#ddd;margin-top:.6rem;text-align:center"></div>
  </div>`;
document.body.appendChild(lightbox);
const lbMediaWrap = lightbox.querySelector("#lbMediaWrap");
const lbCaption = lightbox.querySelector("#lbCaption");
document.getElementById("lbClose").addEventListener("click", ()=> lightbox.style.display="none");
lightbox.addEventListener("click", (e)=> { if(e.target===lightbox) lightbox.style.display="none"; });

document.getElementById("gallery").addEventListener("click", (e)=>{
  const a = e.target.closest("a");
  if(!a) return;
  e.preventDefault();
  const href = a.getAttribute("href");
  const isVideo = a.dataset.video === "true";
  lbMediaWrap.innerHTML = "";
  if(isVideo){
    const v = document.createElement("video");
    v.src = href; v.controls = true; v.autoplay = true; v.style.maxHeight = "70vh"; v.style.width = "100%";
    lbMediaWrap.appendChild(v);
  } else {
    const img = new Image();
    img.src = href; img.style.maxHeight = "80vh"; img.style.width = "100%"; img.style.objectFit = "contain";
    lbMediaWrap.appendChild(img);
  }
  const title = a.dataset.title || "";
  const desc = a.dataset.desc || "";
  const link = a.dataset.link || "#";
  lbCaption.innerHTML = `<strong>${title}</strong><br><span style="opacity:.8">${desc}</span><br><a href="${link}" target="_blank" rel="noopener" style="color:${'#ff69b4'};text-decoration:underline">Open Project ↗</a>`;
  lightbox.style.display = "flex";
});

// Back to top
const btt = document.getElementById("backToTop");
window.addEventListener("scroll", ()=> { if(window.scrollY > 300) btt.classList.add("show"); else btt.classList.remove("show"); });
btt.addEventListener("click", ()=> window.scrollTo({top:0, behavior:"smooth"}));

// scroll reveal
const io = new IntersectionObserver((entries)=> {
  entries.forEach(ent => { if(ent.isIntersecting){ ent.target.classList.add("visible"); io.unobserve(ent.target); } });
}, {threshold:0.18});
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
