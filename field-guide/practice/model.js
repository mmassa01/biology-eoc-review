(() => {
  'use strict';

  const blueprint = [
    {id:'cells', label:'Cells', points:9, items:7},
    {id:'genetics', label:'Cellular Genetics and Heredity', points:11, items:9},
    {id:'classification', label:'Classification and Phylogeny', points:6, items:5},
    {id:'ecology', label:'Ecology', points:12, items:10},
    {id:'evolution', label:'Theory of Evolution', points:8, items:7},
  ];
  const key = form => `biology-eoc-practice/${form}/1`;
  const points = item => item.type === 'multi' ? item.parts[0].key.length : item.parts.length;

  function order(length, seed) {
    let state = 2166136261;
    for (const char of seed) state = Math.imul(state ^ char.charCodeAt(0),16777619);
    const indices = Array.from({length},(_,index)=>index);
    for (let index=indices.length-1;index>0;index--) {
      state ^= state << 13;
      state ^= state >>> 17;
      state ^= state << 5;
      const pick = (state >>> 0) % (index+1);
      [indices[index],indices[pick]] = [indices[pick],indices[index]];
    }
    return indices;
  }

  function itemsFor(bank, form) {
    const all = blueprint.flatMap(({id})=>bank[id][form]);
    return order(all.length,'biology-exam-1:'+form).map(index=>all[index]);
  }

  function complete(item, response = []) {
    if (!Array.isArray(response)) return false;
    return item.parts.every((part,index)=>{
      const values = response[index];
      const needed = Array.isArray(part.key) ? part.key.length : 1;
      return Array.isArray(values) && values.length === needed && new Set(values).size === needed &&
        values.every(value=>Number.isInteger(value) && Object.hasOwn(part.options,value));
    });
  }

  function grade(item, response = []) {
    if (!complete(item,response)) return 0;
    return item.parts.reduce((total,part,index)=>{
      const expected = Array.isArray(part.key) ? part.key : [part.key];
      return total+response[index].filter(value=>expected.includes(value)).length;
    },0);
  }

  function missedSkills(bank, form, result) {
    if (!result?.earned) return [];
    const missed = itemsFor(bank,form).filter(item=>Number.isInteger(result.earned[item.id]) && result.earned[item.id]<points(item));
    return [...new Set(missed.map(item=>item.skill))];
  }

  function read(form) {
    try {
      const value = JSON.parse(localStorage.getItem(key(form)));
      if (!value?.responses || Array.isArray(value.responses) || typeof value.responses !== 'object') return null;
      if (value.result && (!Number.isInteger(value.result.score) || !value.result.earned)) return null;
      return value;
    }
    catch {return null;}
  }

  window.EOCPractice = {blueprint,key,points,order,itemsFor,complete,grade,missedSkills,read};
})();
