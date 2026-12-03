(function(){
var nav=document.getElementById('sitenav');
var b=document.querySelector('.burger');
if(b){b.addEventListener('click',function(){var o=nav.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});}
var nb=document.querySelectorAll('.navbtn');
for(var i=0;i<nb.length;i++){nb[i].addEventListener('click',function(e){var li=this.parentNode;var o=li.classList.toggle('open');this.setAttribute('aria-expanded',o?'true':'false');});}
document.addEventListener('click',function(e){if(!e.target.closest('.navlinks')){var op=document.querySelectorAll('.navlinks li.open');for(var i=0;i<op.length;i++){op[i].classList.remove('open');}}});
var qs=document.querySelectorAll('.faq-q');
for(var j=0;j<qs.length;j++){qs[j].addEventListener('click',function(){var p=document.getElementById(this.getAttribute('aria-controls'));var o=this.getAttribute('aria-expanded')==='true';this.setAttribute('aria-expanded',o?'false':'true');p.style.maxHeight=o?'0px':p.scrollHeight+'px';});}
window.addEventListener('resize',function(){var op=document.querySelectorAll('.faq-q[aria-expanded="true"]');for(var k=0;k<op.length;k++){var p=document.getElementById(op[k].getAttribute('aria-controls'));p.style.maxHeight=p.scrollHeight+'px';}});
})();
