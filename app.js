(() => {
  'use strict';
  const KEY = 'numina-progress-v1';
  const stages = [
    { name:'NUMBER NOOK', label:'STARTER STEPS', icon:'＋', title:'Every great journey starts with a sum.', category:'FOUNDATIONS' },
    { name:'SUBTRACTION STATION', label:'TAKE IT AWAY', icon:'−', title:'Let’s see what’s left over.', category:'FOUNDATIONS' },
    { name:'TIMES TABLE TRAIL', label:'MULTIPLICATION', icon:'×', title:'Ready to make numbers grow?', category:'MULTIPLICATION' },
    { name:'DIVISION GARDEN', label:'SHARE FAIRLY', icon:'÷', title:'A little sharing goes a long way.', category:'DIVISION' },
    { name:'CARRY & BORROW CLUB', label:'ADD & SUBTRACT', icon:'＋', title:'Line it up, then add it up.', category:'PLACE VALUE' },
    { name:'PARTIAL PRODUCT PLACE', label:'MULTI-DIGIT MATH', icon:'×', title:'Break big products into friendly parts.', category:'MULTIPLICATION' },
    { name:'DECIMAL DISTRICT', label:'DECIMAL MATH', icon:'·', title:'Keep the decimal point in line.', category:'DECIMALS' },
    { name:'PERCENT PARK', label:'PERCENTAGES', icon:'%', title:'Find a fair share of the whole.', category:'PERCENT' },
    { name:'ALGEBRA ARCADE', label:'SOLVE FOR X', icon:'x', title:'Give the unknown a name.', category:'ALGEBRA' },
    { name:'QUADRATIC PEAK', label:'ADVANCED THINKING', icon:'²', title:'Factor it and find every solution.', category:'ADVANCED' }
  ];
  const round = n => Math.round((n + Number.EPSILON) * 100) / 100;
  function makeQuestion(level) {
    const stage = Math.floor((level - 1) / 10), i = (level - 1) % 10, n = i + 1;
    let prompt, answer, hint, steps, unit = '', accepted;
    switch (stage) {
      case 0: {
        const a = n + 2, b = (i * 3) % 8 + 1; answer = a + b;
        prompt = `${a} + ${b} = ?`; hint = `Start at ${a} and count forward ${b} steps. You can also split ${b} into a friendly group.`;
        steps = [`Addition means putting the two amounts together: ${a} + ${b}.`, `Count on ${b} from ${a}: ${a + 1}, ${a + 2}${b > 2 ? ', …' : ''}${b > 2 ? `, ${answer - 1}, ${answer}` : ''}.`, `So ${a} + ${b} = ${answer}.`]; break;
      }
      case 1: {
        const a = 25 + i * 7, b = i + 3; answer = a - b;
        prompt = `${a} − ${b} = ?`; hint = `Subtraction asks how much remains. Count back ${b}, or subtract tens and then ones.`;
        steps = [`Write the subtraction: ${a} − ${b}.`, `Take away ${b} from ${a}. One way is to subtract ${Math.floor(b / 10) * 10} first, then ${b % 10}: ${a} − ${Math.floor(b / 10) * 10} = ${a - Math.floor(b / 10) * 10}, then − ${b % 10}.`, `The difference is ${answer}. Check: ${answer} + ${b} = ${a}.`]; break;
      }
      case 2: {
        const a = i + 2, b = i % 5 + 3; answer = a * b;
        prompt = `${a} × ${b} = ?`; hint = `Multiplication is equal groups: ${a} groups of ${b}. Skip-count by ${b}, ${a} times.`;
        steps = [`${a} × ${b} means ${a} equal groups of ${b}.`, `Use a nearby fact: ${a} × ${b} = ${Array.from({length:a}, (_,k)=>b).join(' + ')}.`, `Adding those groups gives ${answer}, so ${a} × ${b} = ${answer}.`]; break;
      }
      case 3: {
        const b = i + 2, q = i + 3, a = b * q; answer = q;
        prompt = `${a} ÷ ${b} = ?`; hint = `Ask: how many groups of ${b} fit into ${a}? Think of the matching multiplication fact.`;
        steps = [`Division shares ${a} into groups of ${b}.`, `Find the number that makes ${b} × ? = ${a}.`, `Since ${b} × ${q} = ${a}, ${a} ÷ ${b} = ${q}. Multiplication checks the answer.`]; break;
      }
      case 4: {
        const a = 148 + i * 37, b = 275 + i * 23; answer = a + b;
        const ones=(a%10)+(b%10), tens=(Math.floor(a/10)%10)+(Math.floor(b/10)%10), hundreds=(Math.floor(a/100)%10)+(Math.floor(b/100)%10);
        prompt = `${a} + ${b} = ?`; hint = `Stack the numbers by place value. Add ones first, carry if the total is 10 or more, then tens and hundreds.`;
        steps = [`Line up ones, tens, and hundreds: ${a} + ${b}.`, `Ones: ${a%10} + ${b%10} = ${ones}. Write ${ones%10} ones and carry ${Math.floor(ones/10)} ten${Math.floor(ones/10)===1?'':'s'}.`, `Tens: ${Math.floor(a/10)%10} + ${Math.floor(b/10)%10}${Math.floor(ones/10)?` + ${Math.floor(ones/10)} carried`:''} = ${tens+Math.floor(ones/10)} tens. Hundreds total ${hundreds+Math.floor((tens+Math.floor(ones/10))/10)}.`, `Add the place values: ${a} + ${b} = ${answer}.`]; break;
      }
      case 5: {
        const a = 12 + i * 7, b = 13 + i * 3; answer = a * b;
        prompt = `${a} × ${b} = ?`; hint = `Split ${b} into tens and ones. Multiply each part by ${a}, then add the partial products.`;
        steps = [`Split ${b} into ${Math.floor(b/10)*10} + ${b%10}.`, `${a} × ${Math.floor(b/10)*10} = ${a*Math.floor(b/10)*10}, and ${a} × ${b%10} = ${a*(b%10)}.`, `Add the partial products: ${a*Math.floor(b/10)*10} + ${a*(b%10)} = ${answer}. This is the distributive property.`]; break;
      }
      case 6: {
        const a = round(1.2 + i * .65), b = round(.4 + i * .15); answer = round(a + b);
        prompt = `${a.toFixed(2)} + ${b.toFixed(2)} = ?`; hint = `Line up the decimal points. Add hundredths to hundredths and tenths to tenths; keep the decimal point in place.`;
        const [aw,af]=a.toFixed(2).split('.'),[bw,bf]=b.toFixed(2).split('.');
        steps = [`Line up the decimal points: ${a.toFixed(2)} + ${b.toFixed(2)}.`, `Add the hundredths and tenths as whole hundredths: ${af} + ${bf} = ${String(Number(af)+Number(bf)).padStart(2,'0')} hundredths.`, `Add the whole-number parts (${aw} + ${bw}) and combine the decimal parts.`, `The total is ${answer.toFixed(2)}. Trailing zeroes don’t change a value, so ${answer} is also correct.`]; break;
      }
      case 7: {
        const p = 10 + (i % 8) * 5, amount = 80 + i * 20; answer = amount * p / 100;
        prompt = `What is ${p}% of ${amount}?`; unit = '';
        hint = `${p}% means ${p} out of 100. Find 10% first, then build up to ${p}%.`;
        steps = [`Percent means “per 100,” so ${p}% = ${p}/100 = ${p/100}.`, `“Of” means multiply: ${amount} × ${p/100}.`, `Calculate ${amount} × ${p} ÷ 100 = ${amount*p} ÷ 100.`, `So ${p}% of ${amount} is ${answer}.`]; break;
      }
      case 8: {
        const a = i % 7 + 2, x = i + 3, b = 5 + i * 2, c = a*x+b; answer = x;
        prompt = `Solve for x:  ${a}x + ${b} = ${c}`; hint = `Undo operations in reverse order: first subtract ${b} from both sides, then divide both sides by ${a}.`;
        steps = [`Start with ${a}x + ${b} = ${c}. The goal is to leave x by itself.`, `Subtract ${b} from both sides: ${a}x = ${c} − ${b} = ${a*x}. Keeping both sides balanced preserves equality.`, `Divide both sides by ${a}: x = ${a*x} ÷ ${a} = ${x}.`, `Check: ${a}(${x}) + ${b} = ${c}. It works!`]; break;
      }
      default: {
        const r = i + 2, s = i + 4, sum = r+s, product=r*s; answer = r; accepted=[r,s];
        prompt = `Solve: x² − ${sum}x + ${product} = 0\n(Type either solution.)`; hint = `Find two numbers whose sum is ${sum} and whose product is ${product}. They become the roots when you factor the quadratic.`;
        steps = [`We need two numbers that add to ${sum} and multiply to ${product}.`, `${r} + ${s} = ${sum}, and ${r} × ${s} = ${product}. So the quadratic factors as (x − ${r})(x − ${s}) = 0.`, `A product is zero when at least one factor is zero: x − ${r} = 0 or x − ${s} = 0.`, `Therefore the two solutions are x = ${r} and x = ${s}. Either answer is accepted.`]; break;
      }
    }
    return {level,stage,meta:stages[stage],prompt,answer,accepted:accepted||[answer],hint,steps,unit};
  }
  let state = load();
  function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&Number.isInteger(s.unlocked))return{unlocked:Math.max(1,Math.min(60,s.unlocked)),stars:s.stars||{}};}catch{}return{unlocked:1,stars:{}};}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch{showToast('Could not save — browser storage may be disabled.');}}
  const $=id=>document.getElementById(id);
  const groups=$('levelGroups'), modal=$('gameModal'); let active=null, attempts=0, hinted=false, toastTimer;
  function render(){
    const completed=Object.keys(state.stars).length; $('totalStars').textContent=Object.values(state.stars).reduce((a,b)=>a+b,0); $('progressText').textContent=completed;
    $('progressBar').style.width=`${completed/60*100}%`;
    groups.innerHTML='';
    stages.forEach((s,gi)=>{
      const group=document.createElement('div');group.className='level-group';
      const label=document.createElement('div');label.className='group-label';label.innerHTML=`<b>${s.name}</b><span>LEVELS ${String(gi*10+1).padStart(2,'0')}–${String(gi*10+10).padStart(2,'0')}</span>`;
      const nodes=document.createElement('div');nodes.className='group-nodes';
      for(let j=1;j<=10;j++){const n=gi*10+j,btn=document.createElement('button');btn.className='level-node';btn.type='button';btn.textContent=String(n).padStart(2,'0');btn.setAttribute('aria-label',`Level ${n}${state.stars[n]?' completed':n===state.unlocked?' available':' locked'}`);
        if(state.stars[n]){btn.classList.add('completed');btn.innerHTML=`${String(n).padStart(2,'0')}<span class="node-star">★</span>`;}
        else if(n===state.unlocked)btn.classList.add('current');else if(n<state.unlocked)btn.classList.add('available');else btn.disabled=true;
        btn.addEventListener('click',()=>openLevel(n));nodes.append(btn);
      }
      group.append(label,nodes);groups.append(group);
    });
  }
  function openLevel(n){if(n>state.unlocked)return;active=makeQuestion(n);attempts=0;hinted=false;modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
    $('levelTag').textContent=`LEVEL ${String(n).padStart(2,'0')}`;$('attemptStars').textContent='☆ ☆ ☆';$('gameProgress').style.width=`${(n-1)/60*100}%`;$('topicIcon').textContent=active.meta.icon;$('topicName').textContent=active.meta.label;$('gameTitle').textContent=active.meta.title;$('questionPrompt').textContent=active.prompt;$('answerUnit').textContent=active.unit;$('levelCategory').textContent=active.meta.category;
    $('answerInput').value='';$('answerInput').disabled=false;$('checkAnswer').disabled=false;$('checkAnswer').innerHTML='Check it <span>→</span>';$('hintBox').hidden=true;$('feedback').hidden=true;$('feedback').className='feedback';setTimeout(()=>$('answerInput').focus(),100);
  }
  function closeLevel(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';active=null;}
  function check(){if(!active)return;const raw=$('answerInput').value.trim().replace(',','.');if(!raw){$('answerInput').focus();return;}const value=Number(raw);if(!Number.isFinite(value)){showFeedback(false);return;}attempts++;const stars=hinted?Math.max(1,3-attempts):Math.max(1,4-attempts);$('attemptStars').textContent=Array.from({length:3},(_,i)=>i<stars?'★':'☆').join(' ');
    const correct=active.accepted.some(a=>Math.abs(a-value)<.011);
    if(correct){
      state.stars[active.level]=Math.max(Number(state.stars[active.level]||0),stars);if(active.level===state.unlocked&&state.unlocked<60)state.unlocked++;save();render();showFeedback(true,stars);
    }else showFeedback(false);
  }
  function showFeedback(correct,stars){const box=$('feedback');box.hidden=false;box.className=`feedback ${correct?'correct':'wrong'}`;
    if(correct){const next=active.level<60?`<button class="next-button" id="nextLevel">${active.level+1<=state.unlocked?'Next level':'Continue'} →</button>`:'<button class="next-button" id="finishButton">Back to the trail →</button>';
      box.innerHTML=`<strong>${stars===3?'Brilliant!':stars===2?'That’s it!':'You got there!'} ${stars===3?'✦':'✓'}</strong><span>${active.level===60?'You completed all 60 levels. What a journey!':`Correct — the answer is ${active.answer}. Your progress is saved.`}</span><br>${next}`;
      $('answerInput').disabled=true;$('checkAnswer').disabled=true;document.getElementById(active.level<60?'nextLevel':'finishButton').addEventListener('click',()=>{const nextLevel=active.level+1;closeLevel();if(nextLevel<=state.unlocked)openLevel(nextLevel);else document.getElementById('journey').scrollIntoView({behavior:'smooth'});});
    }else{const steps=active.steps.map(s=>`<li>${escapeHTML(s)}</li>`).join('');box.innerHTML=`<strong>Not quite — and that’s completely okay.</strong><span>Your answer ${escapeHTML($('answerInput').value)} doesn’t quite match. Here’s a careful way to work it out:</span><ol class="steps">${steps}</ol><span>Try again when you’re ready. You’ve got this!</span>`;}
  }
  function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  function showToast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2500);}
  $('checkAnswer').addEventListener('click',check);$('answerInput').addEventListener('keydown',e=>{if(e.key==='Enter')check();});$('closeGame').addEventListener('click',closeLevel);modal.addEventListener('click',e=>{if(e.target===modal)closeLevel();});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))closeLevel();});
  $('hintButton').addEventListener('click',()=>{if(!active)return;hinted=true;$('hintBox').textContent=active.hint;$('hintBox').hidden=false;});$('continueButton').addEventListener('click',()=>{openLevel(state.unlocked);});$('resetButton').addEventListener('click',()=>{if(confirm('Reset all 60 levels and stars on this device? This cannot be undone.')){state={unlocked:1,stars:{}};save();render();showToast('Fresh start. Your adventure awaits!');}});
  $('aboutButton').addEventListener('click',()=>showToast('60 levels · Helpful step-by-step solutions · Saves on this device · Play offline after your first visit.'));
  render();
  if('serviceWorker' in navigator && location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
})();
