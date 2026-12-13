'use strict';
/* Aparência escolhida em Conta e backup (clara ou escura). Sem escolha, vale a do aparelho.
   Roda no <head>, antes de desenhar a página, pra não piscar na cor errada. */
(function(){try{var v=localStorage.getItem('trilha-tema-v1');if(v==='light'||v==='dark')document.documentElement.dataset.theme=v}catch(e){}})();
