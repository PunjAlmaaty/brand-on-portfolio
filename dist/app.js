const projects = {
 immersion: {title:"Immersion Freediving", items:[["immersion-advice.webp","Daily freediving advice — the portfolio's 1.2M-view example"],["immersion-course.webp","Online course content — Roadmap to Frenzel / Freedive University"],["immersion-testimonial.webp","Customer testimonial, edited for social media"]]},
 wtag:{title:"Winning The Away Game",items:[["wtag-highlight.webp","Podcast interview highlight"],["wtag-episode.webp","Polished full podcast episode"],["wtag-trailer.webp","Episode trailer"]]},
 omb:{title:"Old Man Blue",items:[["omb-video.webp","Brand and competition video"],["omb-giveaway.webp","Competition and giveaway promotion"],["omb-underwater.webp","Underwater content"],["omb-tips.webp","Diving advice and tips"]]},
 
};
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
 const filter=btn.dataset.filter;
 document.querySelectorAll(".filter").forEach(b=>{b.classList.toggle("active",b===btn);b.setAttribute("aria-pressed",String(b===btn));});
 document.querySelectorAll(".project").forEach(p=>p.hidden=filter!=="all"&&!p.dataset.category.split(" ").includes(filter));
}));
const dialog=document.querySelector("#gallery"), picture=document.querySelector("#gallery-image");
let selected=null,index=0,trigger=null;
function showImage(){const items=selected.items;const [src,caption]=items[index];picture.src="assets/"+src;picture.alt=caption;document.querySelector("#gallery-caption").textContent=caption;document.querySelector("#gallery-count").textContent=(index+1)+" of "+items.length;}
document.querySelectorAll("[data-project]").forEach(btn=>btn.addEventListener("click",()=>{trigger=btn;selected=projects[btn.dataset.project];index=0;document.querySelector("#gallery-title").textContent=selected.title;showImage();dialog.showModal();}));
function move(n){if(!selected)return;index=(index+n+selected.items.length)%selected.items.length;showImage();}
document.querySelector("#previous").addEventListener("click",()=>move(-1));document.querySelector("#next").addEventListener("click",()=>move(1));document.querySelector(".close").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener("close",()=>trigger?.focus());dialog.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")move(-1);if(e.key==="ArrowRight")move(1)});
document.querySelector("#copy-email").addEventListener("click",async()=>{const status=document.querySelector("#copy-status"),email=document.querySelector("#email-text").textContent;try{await navigator.clipboard.writeText(email);status.textContent="Email address copied.";}catch{status.textContent="Copy this address: "+email;}});

// Netlify removes its data-netlify marker when form processing is enabled.
// On a static preview without a submission service, do not imply that an enquiry was sent.
const enquiryForm=document.querySelector("#enquiry-form");
if(enquiryForm && enquiryForm.hasAttribute("data-netlify")){
 const mode=document.querySelector("#form-mode"),submit=document.querySelector("#enquiry-submit"),status=document.querySelector("#form-status");
 mode.textContent="Direct form delivery will be enabled on the final host. For now, prepare an email enquiry with these details.";
 submit.textContent="Continue in email";
 enquiryForm.addEventListener("submit",event=>{
  event.preventDefault();
  if(!enquiryForm.reportValidity())return;
  const data=new FormData(enquiryForm);
  if(data.get("bot-field"))return;
  const body=["Name: "+data.get("name"),"Email: "+data.get("email"),"Service: "+data.get("project-type"),"Timeline: "+(data.get("timeline")||"Not specified"),"","Project details:",data.get("message")].join("\n");
  status.textContent="Your email app should open with the enquiry. Review the message and send it from there.";
  window.location.href="mailto:BrandOnDigitalRefinery@gmail.com?subject="+encodeURIComponent("Project enquiry from "+data.get("name"))+"&body="+encodeURIComponent(body);
 });
}
