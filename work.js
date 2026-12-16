const groups=['Data analysis','Data visualization','AI automation','Data science'];
const demo='https://pdady-ai-automation.streamlit.app/';
const data=[
[
['E-commerce profitability','I compared margins after returns across sales channels. Marketplace had the lowest contribution margin at 23.1%.'],
['Repeat purchases','I grouped buyers by acquisition channel. Within 30 days, 31.7% of referral customers bought again, compared with 14.5% from social.'],
['Delivery reliability','I compared carriers by delivery zone. Northline delivered 39 of 53 eligible remote orders late, highlighting a route to investigate.'],
['Field service scorecard','I built an Excel scorecard to track service targets. In December 2025, the combined on-time rate reached 92.4% against a 90% target.']
],[
['Retail trading dashboard','Compare sales and trading performance across the retail business. Explore the dashboard to see how the figures change.'],
['Customer support workload','Review ticket demand alongside service-level performance to find where the support team needs capacity.'],
['Marketing funnel','Follow customers through the funnel to identify the stages where potential buyers drop out.'],
['After Hours','Explore a personal listening recap that turns listening history into a visual story.']
],[
['Retail support assistant','Ask about returns, inspect the policy behind an answer and send the conversation to an agent for review.','Support'],
['Voice receptionist','Request an appointment by voice or text, listen to available times and reschedule using a confirmation code.','Reception'],
['Invoice reconciliation','Review four invoices, catch duplicates and price differences, then export the approved ledger to Excel.','Invoices'],
['Lead qualification','Turn an enquiry into a scored lead, review the reasoning and prepare a personalised follow-up.','Leads']
],[
['Retail demand forecasting','I compared my forecast with last year’s sales. Mean absolute error fell from 16.3 to 6.4 units per product per week.'],
['Subscription churn','I ranked subscriptions for retention outreach. Churn in the top 50 each month was 53.3%, compared with 21.6% overall.'],
['Late invoice prediction','I prioritised invoices for follow-up. The top 50 each month had a late payment rate of 46%, compared with 23.7% overall.'],
['Customer segmentation','I grouped customers by buying behaviour. The least recent group had a median of 218 days since its last purchase.']
]];
const colors=['#e1ddff','#cbf4eb','#ffe9bd','#ffdad2'];
const marks=['M15 20H85V68H46L25 85V68H15Z M32 38H68M32 51H54','M14 45V55M32 28V72M50 10V90M68 28V72M86 45V55','M23 10H77V90L64 81L50 90L36 81L23 90Z M38 31H62M38 48H62M38 65H50','M10 22H90V78H10Z M10 22L50 56L90 22'];
function cover(g,i){
const bars=[30,66,47,83,53,100,76,127,95,149];
return '<svg viewBox="0 0 460 210" aria-hidden="true">'+(g===2?
'<circle cx="230" cy="105" r="81" fill="white"/><path transform="translate(180 55)" stroke-linejoin="round" stroke-linecap="round" fill="none" stroke="#5140bf" stroke-width="6" d="'+marks[i]+'"/>':
i===2? [330,260,188,119].map((w,j)=>'<rect x="'+(230-w/2)+'" y="'+(22+j*44)+'" width="'+w+'" height="34" rx="9" fill="'+['#533ad4','#8172ee','#16af9b','#f58462'][j]+'"/>').join(''):
bars.map((a,j)=>{let h=i===3?30+Math.abs(Math.cos(j*1.26))*115:i===1?bars[9-j]:a;return '<rect x="'+(50+j*37)+'" y="'+(i===3?105-h/2:180-h)+'" width="24" height="'+h+'" rx="12" fill="'+(j%3===0?'#10a88d':'#6654de')+'"/>'}).join(''))+'</svg>'}
const tabs=document.querySelector('#tabs'),grid=document.querySelector('#grid');
function show(group){
 [...tabs.children].forEach((b,k)=>b.setAttribute('aria-pressed',k===group));
 grid.innerHTML=(group===0?[0,1,2,3].map(g=>[g,0]):data[group-1].map((_,i)=>[group-1,i])).map(([g,i])=>{
 const [name,desc,route]=data[g][i],file=['analysis','visualization','', 'science'][g]+(i+1),chart=g===0||g===3;
 const url=g===2?demo+route:file+(chart?'.png':'.html');
 const more=g===0&&i===3?'<a download href="analysis4.xlsx">Download Excel</a>':g===2?'<a href="https://github.com/Pdady-bot/ai-business-automation-portfolio">Source code</a>':'';
 return '<article><div class="visual" style="--t:'+colors[(g+i)%4]+'">'+(chart?'<img loading="lazy" alt="'+name+' results" src="'+url+'">':cover(g,i))+'</div><div class="copy"><small>'+groups[g]+'</small><h3>'+name+'</h3><p>'+desc+'</p><div><a href="'+url+'" aria-label="'+name+' — open project">'+(chart?'View full chart':g===2?'Try live demo':'Open dashboard')+'</a>'+more+'</div>'+(g===2?'<p style="font-size:0.89rem;line-height:1.5;margin:14px 0 0;color:#505675">If the demo is asleep, click &ldquo;Yes, get this app back up!&rdquo; and give Streamlit a moment to load.</p>':'')+'</div></article>'
 }).join('');
}
['Featured',...groups].forEach((s,k)=>{const b=document.createElement('button');b.textContent=s;b.onclick=()=>show(k);tabs.append(b)});show(0);
