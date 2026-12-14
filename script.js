(function(){
  var days=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  var open=[10,8,8,8,8,8,8], close=21;
  function fmt(h){return (h>12?h-12:h)+":00 "+(h>=12?"PM":"AM");}
  function ist(){
    var p=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Kolkata",weekday:"long",hour:"numeric",minute:"numeric",hour12:false}).formatToParts(new Date());
    var o={};p.forEach(function(x){o[x.type]=x.value;});
    return {day:days.indexOf(o.weekday),t:(+o.hour%24)+(+o.minute)/60};
  }
  var n=ist(), isOpen=n.t>=open[n.day]&&n.t<close;
  document.getElementById("dot").className="dot "+(isOpen?"on":"off");
  document.getElementById("status").textContent=isOpen?"Open now · Closes 9 PM":"Closed now · Opens "+fmt(n.t<open[n.day]?open[n.day]:open[(n.day+1)%7]);
  var rows="";
  [1,2,3,4,5,6,0].forEach(function(d){
    rows+='<tr'+(d===n.day?' class="today"':'')+'><td>'+days[d]+'</td><td>'+fmt(open[d])+' – '+fmt(close)+'</td></tr>';
  });
  document.getElementById("hours").innerHTML=rows;
  document.getElementById("yr").textContent=new Date().getFullYear();
  var g=[];try{g=JSON.parse(document.getElementById("gallery-data").textContent)||[];}catch(e){}
  var box=document.getElementById("gallery"),lb=document.getElementById("lb");
  lb.onclick=function(){lb.hidden=true;};
  document.addEventListener("touchstart",function(){},{passive:true});
  document.addEventListener("pointerdown",function(e){
    var t=e.target.closest(".btn,.fab,.shot");if(!t)return;
    t.classList.add("pressed");
    var up=function(){t.classList.remove("pressed");};
    ["pointerup","pointercancel","pointerleave"].forEach(function(n){t.addEventListener(n,up,{once:true});});
    if(t.classList.contains("btn")||t.classList.contains("fab")){
      var r=t.getBoundingClientRect(),s=Math.max(r.width,r.height)*2,k=document.createElement("span");
      k.className="rp";k.style.cssText="width:"+s+"px;height:"+s+"px;left:"+(e.clientX-r.left-s/2)+"px;top:"+(e.clientY-r.top-s/2)+"px";
      t.appendChild(k);setTimeout(function(){k.remove();},650);
    }
    try{if(navigator.vibrate)navigator.vibrate(12);}catch(x){}
  });
  if(!g.length){for(var i=0;i<6;i++){var d=document.createElement("div");d.className="ph";d.textContent="📷 Clinic photo coming soon";box.appendChild(d);}}
  g.forEach(function(p){var b=document.createElement("button");b.className="shot";var im=document.createElement("img");im.src=p.url;im.alt=p.caption||"Clinic photo";im.loading="lazy";b.appendChild(im);b.onclick=function(){lb.querySelector("img").src=p.url;lb.hidden=false;};box.appendChild(b);});
})();
