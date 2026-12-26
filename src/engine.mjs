export function score(total,correct,wrong,marks=1,penalty=1/3){
  if(![total,correct,wrong].every(n=>Number.isSafeInteger(n)&&n>=0)||correct+wrong>total||!Number.isFinite(marks)||marks<=0||!Number.isFinite(penalty)||penalty<0||penalty>1)throw new RangeError("Invalid exam counts or marking rule");
  return {net:Math.round((correct*marks-wrong*marks*penalty)*100)/100,accuracy:correct+wrong?correct/(correct+wrong):null,skipped:total-correct-wrong,maximum:total*marks};
}

export function dayAdd(day,n){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(day)||!Number.isSafeInteger(n))throw new RangeError("Invalid date");
  const d=new Date(day+"T00:00:00Z");if(!Number.isFinite(+d)||d.toISOString().slice(0,10)!==day)throw new RangeError("Invalid date");
  d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);
}

export function review(card,rating,day){
  const intervals=[1,3,7,14,30,60,90];
  if(!["again","hard","good","easy"].includes(rating))throw new RangeError("Invalid rating");
  const stage=Number.isInteger(card.stage)?Math.max(0,Math.min(6,card.stage)):0;
  const next=rating==="again"?0:rating==="hard"?Math.max(0,stage-1):Math.min(6,stage+(rating==="easy"?2:1));
  return {...card,stage:next,due:dayAdd(day,intervals[next]),reviews:(card.reviews||0)+1};
}

export function mastery(sessions,topicId){
  const a=sessions.filter(s=>s.topicId===topicId);const attempted=a.reduce((n,s)=>n+s.correct+s.wrong,0);const correct=a.reduce((n,s)=>n+s.correct,0);
  return {attempted,correct,accuracy:attempted?correct/attempted:null,estimate:(correct+2)/(attempted+4)};
}

export function plan(topics,sessions,cards,day,budget){
  if(!Number.isSafeInteger(budget)||budget<0||budget>720)throw new RangeError("Invalid budget");
  const ranked=topics.map(t=>{const m=mastery(sessions,t.id);const due=cards.filter(c=>c.topicId===t.id&&c.due<=day).length;return {id:t.id,name:t.name,priority:(1-m.estimate)*.65+Math.min(1,due/5)*.25+(t.importance||0)/5*.1,due,accuracy:m.accuracy};}).sort((a,b)=>b.priority-a.priority||a.id.localeCompare(b.id));
  const result=[];for(const t of ranked){if(budget<15)break;const minutes=Math.min(budget,t.due?30:45);result.push({...t,minutes,reason:t.due?`${t.due} reviews due`:t.accuracy===null?"No practice history":"Prioritize weaker mastery"});budget-=minutes;}return result;
}
