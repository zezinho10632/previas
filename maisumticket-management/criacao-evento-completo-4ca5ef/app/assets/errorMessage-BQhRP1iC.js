function t(a,o="Não foi possível concluir. Tente de novo."){const s=a,e=s?.data?.message??s?.response?._data?.message;return typeof e=="string"&&e.trim()?e:o}export{t as a};
