(() => {
  const B=window.Bloom;
  B.reveals={
    afifa:[
      ['The Arrival','Some wield power to destroy. Others wield it to protect.'],
      ['The Character Reveal','Afifa. The Moonlight Mage. A guardian whose elegance hides extraordinary power.'],
      ['Her Power','With every movement, petals dance. With every spell, the battlefield changes.'],
      ['Afifa','Where darkness falls, she becomes the light.']
    ],
    maliha:[
      ['The Silence','Some girls were born to be seen. Others were born to change what they see.'],
      ['The Character Reveal','Maliha. The Quiet Revolution. Silent in presence. Unstoppable in action.'],
      ['The Combat','She does not seek the spotlight. She creates her own path, leaving nothing but petals in her wake.'],
      ['Maliha','Still soft. Still dangerous.']
    ]
  };
  B.revealFrames=()=>Object.entries(B.reveals).flatMap(([id,shots])=>shots.map(([title,text],shot)=>({
    id,title,text,shot,kind:'reveal',chapter:id==='afifa'?'The Moonlight Mage':'The Quiet Revolution',
    role:id==='afifa'?'MAGE / SUPPORT':'DUELIST / CONTROLLER',arena:id==='afifa'?0:2
  })));
})();
