(function(){
  var d=document;
  requestAnimationFrame(function(){setTimeout(function(){d.querySelector('.hero').classList.add('open')},150)});
  // accordion
  d.querySelectorAll('.q button').forEach(function(b){b.addEventListener('click',function(){
    var q=b.parentNode,o=q.classList.toggle('o');b.setAttribute('aria-expanded',o)})});
  // tabs
  var tabs=d.querySelectorAll('.tabs button'),panes=d.querySelectorAll('.pane');
  tabs.forEach(function(t){t.addEventListener('click',function(){
    tabs.forEach(function(x){x.setAttribute('aria-selected',x===t)});
    panes.forEach(function(p){var on=p.dataset.i===t.dataset.p;p.hidden=!on;p.classList.toggle('in',on)})})});
  // vote (in memory only)
  var opts=['Музыкальная драма на национальный сюжет','Балет без слов','Современная драматическая постановка'],
      cnt=[0,0,0],voted=false,box=d.getElementById('vote');
  opts.forEach(function(t,i){
    var b=d.createElement('button');
    b.innerHTML='<span class="pc"></span><b>'+t+'</b><i></i>';
    b.addEventListener('click',function(){
      if(voted)return;voted=true;cnt[i]++;
      var tot=cnt.reduce(function(a,c){return a+c},0);
      box.querySelectorAll('button').forEach(function(x,j){
        var p=Math.round(cnt[j]/tot*100);x.querySelector('.pc').textContent=p+'%';x.querySelector('i').style.width=p+'%'});
    });box.appendChild(b)});
  // reveal
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}})},{threshold:.08});
  d.querySelectorAll('.rv').forEach(function(s){io.observe(s)});
  // scroll spy + progress
  var links=[].slice.call(d.querySelectorAll('#menu a')),secs=links.map(function(a){return d.querySelector(a.getAttribute('href'))}),bar=d.getElementById('bar');
  function sp(){
    var h=d.documentElement,y=window.scrollY;
    bar.style.width=(y/(h.scrollHeight-innerHeight)*100)+'%';
    var cur=0;secs.forEach(function(s,i){if(s.getBoundingClientRect().top<innerHeight*.4)cur=i});
    links.forEach(function(a,i){a.classList.toggle('on',i===cur&&y>innerHeight*.5)});
  }
  addEventListener('scroll',sp,{passive:true});sp();
})();
