const a=r=>r?r.split(" ").map(n=>n.charAt(0).toUpperCase()).join(""):"",e=(r,t="BRL")=>r==null?"-":new Intl.NumberFormat("pt-BR",{style:"currency",currency:t}).format(r);export{a,e as f};
