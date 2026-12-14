;(() => {
  'use strict'
  const cfg = {"id": "almost-lore", "target": ".cover-story", "inside": true, "dynamic": true}
  if (!window.matchMedia || !window.ResizeObserver || !window.IntersectionObserver) return
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  if (navigator.connection?.saveData) return
  const {PI, cos, sin, abs, min, max, pow, exp, sqrt, floor} = Math
  const tau = 2*PI, fract = v => v-floor(v), hash = i => fract(sin(123.456*i+56.78)*13758.124)
  const sat = v => max(0,min(1,v)), smooth = v => (v=sat(v),v*v*(3-2*v))
  const mix = (a,b,f) => a+(b-a)*f
  function mount(el) {
    const host = cfg.inside ? el : el.parentElement
    if (!host || host.querySelector('[data-kinetic="'+cfg.id+'"]')) return
    const canvas = document.createElement('canvas')
    const c = canvas.getContext('2d')
    if (!c) return
    const {style} = canvas
    canvas.dataset.kinetic = cfg.id
    canvas.setAttribute('aria-hidden','true')
    if (getComputedStyle(host).position === 'static') host.style.position='relative'
    Object.assign(style,{position:'absolute',display:'block',pointerEvents:'none',margin:'0',maxWidth:'none',maxHeight:'none',zIndex:cfg.z||'1'})
    host.append(canvas)
    let w=0,h=0,mouseX=0,mouseY=0,mx=0,my=0,elapsed=0,old=0,frame=0,visible=false,paused=false
    const stop = new AbortController(), opt = {signal:stop.signal,passive:true}
    const button = cfg.control && document.createElement('button')
    const link = cfg.link && document.querySelector(cfg.link)
    const duration = button || link ? Infinity : 4.85
    const visibility=el.style.visibility
    function ink(fill,stroke,width=1) {
      if (fill) { c.fillStyle=fill; c.fill() }
      if (stroke) { c.strokeStyle=stroke; c.lineWidth=width; c.stroke() }
    }
    function dot(x,y,r,color,ry=r,rot=0) {
      c.beginPath(); c.ellipse(x,y,max(0,r),max(0,ry),rot,0,tau); ink(color)
    }
    function path(points,stroke,width=1,fill=null) {
      c.beginPath()
      for (const p of points) c.lineTo(p[0],p[1])
      if (fill) c.closePath()
      ink(fill,stroke,width)
    }
    function grad(x,y,X,Y,...colors) {
      const g=c.createLinearGradient(x,y,X,Y)
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
      return g
    }
    function glow(x,y,r,color) {
      const g=c.createRadialGradient(x,y,0,x,y,r)
      g.addColorStop(0,color); g.addColorStop(1,color.slice(0,7)+'00')
      dot(x,y,r,g)
    }
    function spark(x,y,r,color) {
      c.save(); c.translate(x,y)
      path([[0,-r],[r*.13,-r*.12],[r*.75,0],[r*.13,r*.12],[0,r],[-r*.13,r*.12],[-r*.75,0],[-r*.13,-r*.12]],null,1,color)
      c.restore()
    }
    function paint(t) {
      c.setTransform(canvas.width/w,0,0,canvas.height/h,0,0)
      c.clearRect(0,0,w,h)
      c.save()
      c.lineCap='round'; c.lineJoin='round'
      // The winding escapement of a pocket watch emerges from the emulsion.
      const radius=min(w*.17,113), fade=smooth(t*1.8)*smooth((4.85-t)*1.4)
      c.save()
      c.translate(w-radius-22,radius+25)
      c.scale(radius/100,radius/100)
      c.globalAlpha=.86*fade
      dot(0,0,97,'#0a241dc9')
      for (const r of [98,95,86,80,54]) {
        c.beginPath(); c.arc(0,0,r,-PI/2,-PI/2+tau*smooth(t*.87));ink(null,'#eed09d',r===95?1.7:.7)
      }
      for(let i=0;i<60;i++){
        c.rotate(tau/60);path([[0,-92],[0,i%5?-89:-82]],'#f9e3c1',i%5?.65:2)
      }
      for(const [x,y,r,N,dir] of [[-17,-9,28,24,1],[23,17,17,16,-1],[-8,37,13,12,-2]]){
        c.save();c.translate(x,y);c.rotate(dir*(t*.7+.02*sin(t*23)))
        for(let i=0;i<N;i++){
          c.rotate(tau/N);path([[0,r-2],[0,r+3]],'#ddb479',3.5)
          if(i%(N/4)===0) path([[0,0],[0,r]],'#e1b881',2)
        }
        c.beginPath();c.arc(0,0,r-2,0,tau);ink(null,'#dfb37e',3)
        dot(0,0,4,'#fff2be'); c.restore()
      }
      for(const a of [2.25,4.74+floor(t*5)*tau/60]){
        c.save(); c.rotate(a);path([[0,11],[0,-72]],'#ffe6ba',1.8); c.restore()
      }
      dot(0,0,5,'#f7c47c');c.restore()
      c.globalAlpha=fade*.85
      for(let i=0;i<66;i++) {
        const a=fract(hash(i)+.13*t)
        const x=w*hash(i+30)+sin(t+i)*10,y=h*(.51-.5*a)
        c.globalAlpha=sin(a*PI)*fade*.7
        dot(x,y,hash(i+2)*2,'#ffedc3')
      }
      c.restore()
    }
    function tick(now) {
      frame=0
      if (!visible || paused || document.hidden || reduced.matches || !canvas.isConnected || !w || !h) return
      if (!old || now-old>=1000/36) {
        elapsed=min(duration,elapsed+(old?min(65,now-old)/1000:0))
        old=now
        mx=mix(mx,mouseX,.12); my=mix(my,mouseY,.12)
        paint(elapsed)
      }
      if (elapsed<duration) frame=requestAnimationFrame(tick)
    }
    function wake() {
      if (frame) cancelAnimationFrame(frame)
      frame=old=0
      if (visible && !paused && !document.hidden && !reduced.matches && elapsed<duration) frame=requestAnimationFrame(tick)
    }
    function layout() {
      const a=el.getBoundingClientRect(), b=host.getBoundingClientRect()
      let x=a.left-b.left-host.clientLeft,y=a.top-b.top-host.clientTop
      w=a.width;h=a.height
      const phone=innerWidth<760

      const off=reduced.matches || w<2 || h<2
      if (button) button.style.display=off?'none':'grid'
      style.display=off?'none':'block'
      if (off) { if (cfg.replace) el.style.visibility=visibility; wake(); return }
      style.left=x+'px'; style.top=y+'px'; style.width=w+'px'; style.height=h+'px'
      const dpr=min(devicePixelRatio||1,2,sqrt(1600000/(w*h)))
      canvas.width=Math.round(w*dpr); canvas.height=Math.round(h*dpr)
      paint(elapsed)
      if (cfg.replace) el.style.visibility='hidden'
      if (button) {
        button.style.left=(x+w-37)+'px'; button.style.top=(y+h-37)+'px'
      }
      wake()
    }
    if (button) {
      button.type='button'
      Object.assign(button.style,{position:'absolute',placeItems:'center',zIndex:'4',width:'32px',minWidth:'32px',height:'32px',minHeight:'32px',borderRadius:'50%',padding:'0',margin:'0',border:'1px solid #aaa6',background:'#131518c9',color:'#fff',font:'bold 12px/1 system-ui',letterSpacing:'0',cursor:'pointer',pointerEvents:'auto'})
      function label() {
        button.textContent=paused?'▶':'Ⅱ'
        button.title=(paused?'Play ':'Pause ')+cfg.control
        button.setAttribute('aria-label',button.title)
      }
      label()
      button.addEventListener('click',()=>{paused=!paused;label();wake()},opt)
      host.append(button)
    }
    if (link) {
      const follow=()=>{ paused=link.getAttribute('aria-pressed')==='true'; wake() }
      link.addEventListener('click',()=>requestAnimationFrame(follow),opt)
      follow()
    }
    function replay() {
      if (!button && !link && !reduced.matches && elapsed>=duration) { elapsed=0; wake() }
    }
    host.addEventListener('pointerenter',replay,opt)
    host.addEventListener('pointerdown',replay,opt)
    window.addEventListener('pointermove',e=>{
      if (!visible || paused || reduced.matches || elapsed>=duration) return
      const a=canvas.getBoundingClientRect()
      mouseX=sat((e.clientX-a.left)/w)*2-1; mouseY=sat((e.clientY-a.top)/h)*2-1
    },opt)

    const io=new IntersectionObserver(entries=>{visible=entries[entries.length-1].isIntersecting;wake()})
    const ro=new ResizeObserver(layout)
    io.observe(canvas); ro.observe(host); if(host!==el) ro.observe(el)
    window.addEventListener('resize',layout,opt)
    window.addEventListener('load',layout,opt)
    document.addEventListener('visibilitychange',wake,opt)
    reduced.addEventListener('change',layout,opt)
    layout()
    return () => {
      stop.abort(); io.disconnect();ro.disconnect();cancelAnimationFrame(frame)
      canvas.remove(); if(button) button.remove()
      if(cfg.replace) el.style.visibility=visibility
    }
  }
  let current, unmount
  function find() {
    const target=document.querySelector(cfg.target)
    if (target===current && (!current || current.isConnected && document.querySelector('[data-kinetic="'+cfg.id+'"]'))) return
    if (unmount) unmount()
    current=target; unmount=target && mount(target)
  }
  function init() {
    find()
    if (cfg.dynamic) new MutationObserver(()=>{if (!current?.isConnected || !document.querySelector('[data-kinetic="'+cfg.id+'"]')) find()}).observe(document.body,{childList:true,subtree:true})
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true})
  else init()
})()
