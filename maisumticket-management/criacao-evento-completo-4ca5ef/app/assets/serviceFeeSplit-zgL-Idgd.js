const r=o=>Math.round(o*100)/100,u=(o,n,t)=>{const s=t==="BUYER"?n:t==="SPLIT_50_50"?n/2:0;return{buyerPays:r(o+s),serviceFee:r(n),producerReceives:r(o-(n-s))}};export{u as s};
