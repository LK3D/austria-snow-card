/* ---------- Home-Assistant-Karten ---------- */
const ASC_CSS=`:host{display:block}
ha-card{display:block;overflow:hidden;background:#0d0f15;border-radius:var(--ha-card-border-radius,12px);color:#f2f3f6}
.root{--tx:#f2f3f6;--mu:#98a0af;--fa:#a0a4ad;--bd:rgba(255,255,255,.075);--sf:rgba(255,255,255,.055);--sf2:rgba(255,255,255,.1);
 position:relative;box-sizing:border-box;color:var(--tx);font-family:Inter,"Segoe UI",Roboto,system-ui,sans-serif;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
.big{container-type:size;height:var(--asc-h,640px)}
.big .root{--u:min(calc(100cqw/124),calc(100cqh/66));height:100%;padding:calc(var(--u)*1.6);display:flex;flex-direction:column;gap:calc(var(--u)*1);font-size:calc(var(--u)*1.6)}
.hd{display:flex;align-items:baseline;gap:calc(var(--u)*1.2);flex:none}.hd b{font-size:calc(var(--u)*2);font-weight:500}.hd span{font-size:calc(var(--u)*1.2);color:var(--mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bd{flex:1;min-height:0}
.small{container-type:inline-size}
.small .root{--u:calc(100cqw/42);padding:calc(var(--u)*1.6) calc(var(--u)*2);font-size:calc(var(--u)*1.6);cursor:pointer}
.card{background:var(--sf);border:1px solid var(--bd);border-radius:calc(var(--u)*2.2);box-sizing:border-box}
.lbl{display:flex;align-items:baseline;gap:calc(var(--u)*1);font-size:calc(var(--u)*1.25);letter-spacing:.12em;text-transform:uppercase;color:var(--mu);font-weight:600}
.mut{color:var(--mu);font-size:calc(var(--u)*1.5)}
button{font-family:inherit}`;
const ascEsc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ascCore=()=>window.austriaSnowCore;
class AustriaSnowBase extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'});this._root=this.shadowRoot;this._last='';}
 _$(s){return this.shadowRoot.querySelector(s)}
 set hass(h){const f=!this._h;this._h=h;const c=this._cfg||{},lg=c.language||(h&&((h.locale&&h.locale.language)||h.language))||'de';ascCore().lang(lg);if(f)this._req()}
 get hass(){return this._h}
 _req(){if(this._raf)return;this._raf=requestAnimationFrame(()=>{this._raf=0;if(!this.isConnected)return;try{this._update()}catch(e){console.error('austria-snow-card',e)}})}
 connectedCallback(){this._req();if(!this._iv)this._iv=setInterval(()=>this._req(),3e4)}
 disconnectedCallback(){clearInterval(this._iv);this._iv=0;const c=ascCore();c&&c._drop&&c._drop(this)}
}
class AustriaSnowCard extends AustriaSnowBase{
 static getStubConfig(){return{stations:['TAUP2','LAWI2'],mode:'map',ski:true}}
 setConfig(c){this._cfg=Object.assign({},c||{});ascCore().cfg(this._cfg);
  this.shadowRoot.innerHTML=`<style>${ASC_CSS}</style><ha-card class="big" style="--asc-h:${/^\d+$/.test(String(this._cfg.height||''))?this._cfg.height+'px':ascEsc(this._cfg.height||'640px')}"><div class="root"><div class="hd"><b></b><span></span></div><div class="bd"></div></div></ha-card>`;
  this._last='';const r=this.shadowRoot;
  r.addEventListener('click',e=>{const t=e.composedPath().find(n=>n&&n.dataset&&n.dataset.a==='wsx');if(!t)return;e.preventDefault();ascCore().set(t.dataset.k,t.dataset.o)});
  this._req()}
 getCardSize(){return 12}
 getGridOptions(){return{columns:'full',rows:12,min_rows:8}}
 _update(){const tb=this._$('.hd b'),tt=this._cfg.title||ascCore().L('Schnee Österreich');if(tb&&tb.textContent!==tt)tb.textContent=tt;const r=ascCore().page(this);if(!r)return;const [html,sub]=r,bd=this._$('.bd');if(bd&&html!==this._last){bd.innerHTML=html;this._last=html}const sp=this._$('.hd span');if(sp&&sp.textContent!==sub)sp.textContent=sub||''}
}
class AustriaSnowTile extends AustriaSnowBase{
 static getStubConfig(){return{stations:['TAUP2','LAWI2'],title:'Tauplitz · Schnee'}}
 setConfig(c){this._cfg=Object.assign({},c||{});this._stations=Array.isArray(c.stations)&&c.stations.length?c.stations.map(String).slice(0,4):null;this._title=c.title||'Schnee';
  this.shadowRoot.innerHTML=`<style>${ASC_CSS}</style><ha-card class="small"><div class="root"></div></ha-card>`;this._last='';
  this._$('.root').addEventListener('click',()=>{const a=this._cfg.tap_action;if(a&&a.action==='navigate'&&a.navigation_path){history.pushState(null,'',a.navigation_path);window.dispatchEvent(new CustomEvent('location-changed'))}});
  this._req()}
 getCardSize(){return 3}
 getGridOptions(){return{columns:6,rows:3,min_rows:2}}
 _update(){const html=ascCore().tile(this),el=this._$('.root');if(el&&html!==this._last){el.innerHTML=html||'';this._last=html}}
}
if(!customElements.get('austria-snow-card'))customElements.define('austria-snow-card',AustriaSnowCard);
if(!customElements.get('austria-snow-tile'))customElements.define('austria-snow-tile',AustriaSnowTile);
window.customCards=window.customCards||[];
if(!window.customCards.some(c=>c.type==='austria-snow-card'))window.customCards.push(
 {type:'austria-snow-card',name:'Austria Snow Card',description:'Snow depths from the Austrian avalanche services and ski areas with slopes, lifts and live status',preview:false,documentationURL:'https://github.com/LK3D/austria-snow-card'},
 {type:'austria-snow-tile',name:'Austria Snow Tile',description:'Snow depth and new snow of up to 4 stations',preview:false,documentationURL:'https://github.com/LK3D/austria-snow-card'});
console.info('%c AUSTRIA-SNOW-CARD %c v@VERSION@ ','background:#4f8fe8;color:#fff;border-radius:3px 0 0 3px','background:#222;color:#fff;border-radius:0 3px 3px 0');
