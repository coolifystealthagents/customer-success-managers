(()=>{
const pages=["/services/customer-onboarding-support", "/services/knowledge-operations", "/services/renewal-coordination", "/services/customer-feedback-operations", "/services/customer-health-operations", "/services/escalation-coordination", "/services/adoption-follow-up", "/services/business-review-preparation"];
function render(){
 const path=location.pathname.replace(/\/$/,'');
 if(!pages.includes(path)||document.querySelector('[data-reader17],.vc-mast'))return;
 const title=document.querySelector('h1');if(!title)return;
 const root=title.closest('.ip-service,.nx-page,.service-detail,main')||document.body;
 const sections=[...root.querySelectorAll('section')].filter(e=>!e.closest('footer,nav,aside,.vc-ledger')&&!e.contains(title)&&e.querySelector('h2')&&!e.parentElement.closest('section'));
 if(!sections.length)return;
 const end=sections.find(e=>/faq|questions|before you start/i.test(e.querySelector('h2').textContent+' '+e.className))||sections.at(-1);
 const mid=sections[Math.min(Math.floor(sections.length*.4),sections.indexOf(end))];
 function block(markup,anchor){
 const box=document.createElement('div');box.className='vc-ledger vc-inset';box.dataset.reader17='legacy';box.innerHTML=markup;
 box.querySelectorAll('[data-topic]').forEach(el=>el.textContent=title.innerText.trim());
 anchor.before(box);return box}
 block("<section class=\"vc-compare vc-wrap\"><p class=\"vc-label\"><span data-topic></span></p><h2>Who handles <em>what?</em></h2><table><thead><tr><th scope=\"col\">Work status</th><th scope=\"col\">Assistant</th><th scope=\"col\">Your team</th></tr></thead><tbody><tr><td data-label=\"Work status\">Ready to start</td><td data-label=\"Assistant\">Check the request against the approved example and record the due date.</td><td data-label=\"Your team\">Confirm who will accept the result and which decisions need approval.</td></tr><tr><td data-label=\"Work status\">A detail is missing</td><td data-label=\"Assistant\">Flag the missing information, link the original request and send one focused question.</td><td data-label=\"Your team\">Supply the missing detail or decide whether to hold the request.</td></tr><tr><td data-label=\"Work status\">Ready for review</td><td data-label=\"Assistant\">Show what changed, where the record lives and which items remain open.</td><td data-label=\"Your team\">Check the result against the brief and approve it or return specific feedback.</td></tr></tbody></table></section><aside class=\"vc-band\"><div class=\"vc-wrap\"><h2>Which step takes the most time?</h2><a class=\"vc-btn\" href=\"/contact-us\">Talk through your process \u2197</a></div></aside>",mid);
 block("<section class=\"vc-reviews vc-wrap\"><p class=\"vc-label\">Client perspectives</p><h2>Working with <em>StealthAgents</em></h2><div><figure><blockquote>\u201cWe especially appreciate how diligent and pleasant Evy is. True pros.\u201d</blockquote><figcaption><strong>Rich Cochran</strong> \u00b7 Client</figcaption></figure><figure><blockquote>\u201cAgents tackled diverse tasks seamlessly and manager Charm consistently provides excellent talent matches.\u201d</blockquote><figcaption><strong>George Assi</strong> \u00b7 Two-year partner</figcaption></figure></div><a href=\"https://stealthagents.com/\">Reviews published by StealthAgents \u2197</a></section><section class=\"vc-reading vc-wrap\"><div><h2>Planning the first week</h2><details><summary>What makes a useful trial?</summary><p>Choose one ordinary request and one with missing information. Compare the finished result with a previously accepted example, then check that the second request reached the right person.</p></details><details><summary>How should we measure turnaround?</summary><p>Record when the request is ready to work on and when the reviewer accepts it. Track time spent waiting for approvals separately so you can see where the delay happened.</p></details><details><summary>Who handles an urgent exception?</summary><p>Agree on a primary contact and a backup before work begins. Include the due time, the decision needed and a link to the original request in each escalation.</p></details></div></section>",end);
}
let pending=false;
new MutationObserver(()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;render()})}}).observe(document.body,{childList:true,subtree:true});
render()
})()
