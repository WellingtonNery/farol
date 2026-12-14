'use strict';
/* Farol: login e conversa com o servidor (Supabase).
   Sem bibliotecas de terceiros: só fetch, direto nas APIs REST do Supabase Auth e do PostgREST.
   Segurança, em resumo:
   - a chave do config.js é a pública (publishable/anon); quem protege os dados é o RLS no banco;
   - a senha nunca é guardada, só os tokens da sessão (e só em sessionStorage se você não marcar "manter conectado");
   - o app recusa a chave secreta e recusa rodar dentro de moldura (iframe) de outro site. */

/* Anti-clickjacking: o <style id="anticj"> do index.html esconde a página, e ela só aparece
   se não estiver dentro de uma moldura (iframe). O GitHub Pages não deixa mandar o cabeçalho
   frame-ancestors, então a defesa fica aqui. */
(function(){
  if(window.self===window.top){const s=document.getElementById('anticj');if(s)s.remove()}
})();

const Nuvem=(()=>{
  const C=Object(window.TRILHA_CONFIG);
  const BASE=String(C.SUPABASE_URL||'').trim().replace(/\/+$/,'');
  const KEY=String(C.SUPABASE_KEY||'').trim();
  const LOCALHOST=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const SK='trilha-sessao-v1';

  function b64json(part){
    try{
      let s=part.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';
      return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s),c=>c.charCodeAt(0))));
    }catch(e){return null}
  }
  const claims=t=>typeof t==='string'&&t.split('.').length===3?b64json(t.split('.')[1]):null;

  let problem='';
  const urlOk=/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(BASE)||(LOCALHOST&&/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(BASE));
  if(KEY.startsWith('sb_secret_')||(claims(KEY)||{}).role==='service_role')
    problem='A chave em config.js é a SECRETA. Troque pela chave pública (publishable) e gere outra chave secreta no painel do Supabase.';
  else if(BASE&&!urlOk)problem='O endereço em config.js não parece um projeto do Supabase (https://xxxx.supabase.co).';
  else if(BASE&&!KEY)problem='Falta a chave pública em config.js.';
  const configured=!!(BASE&&KEY)&&!problem;

  class Erro extends Error{constructor(msg,status,code){super(msg);this.status=status;this.code=code}}
  const enc=encodeURIComponent;
  const now=()=>Math.floor(Date.now()/1000);

  /* ---------- eventos ---------- */
  const H={};
  const on=(ev,fn)=>{(H[ev]=H[ev]||[]).push(fn)};
  const emit=(ev,x)=>{(H[ev]||[]).forEach(fn=>{try{fn(x)}catch(e){}})};

  /* ---------- sessão ---------- */
  let ses=null,pending=null,refreshing=null;
  function load(){
    for(const st of [localStorage,sessionStorage]){
      try{
        const s=JSON.parse(st.getItem(SK)||'null');
        if(s&&typeof s.access_token==='string'&&typeof s.refresh_token==='string'&&typeof s.uid==='string')return {...s,remember:st===localStorage};
      }catch(e){}
    }
    return null;
  }
  function persist(){
    try{localStorage.removeItem(SK)}catch(e){}
    try{sessionStorage.removeItem(SK)}catch(e){}
    if(!ses)return;
    const v=JSON.stringify({access_token:ses.access_token,refresh_token:ses.refresh_token,expires_at:ses.expires_at,uid:ses.uid,email:ses.email});
    try{(ses.remember?localStorage:sessionStorage).setItem(SK,v)}catch(e){}
  }
  function fromAuth(r,remember){
    if(!r||typeof r.access_token!=='string'||typeof r.refresh_token!=='string')throw new Erro('resposta inesperada',500,'bad_response');
    const c=claims(r.access_token)||{},u=r.user||{};
    return {access_token:r.access_token,refresh_token:r.refresh_token,expires_at:+r.expires_at||(now()+(+r.expires_in||3600)),uid:String(u.id||c.sub||''),email:String(u.email||c.email||''),remember:!!remember};
  }
  if(configured)ses=load();

  /* link de recuperação de senha ou de convite: o Supabase volta pra cá com #access_token=...&type=recovery (ou invite).
     Os tokens saem da barra de endereço na hora, pra não ficarem no histórico. */
  let recovery=null,linkError='';
  if(configured&&/(^|[#&])(access_token|error|error_description)=/.test(location.hash)){
    const h=new URLSearchParams(location.hash.slice(1));
    if(/^(recovery|invite)$/.test(h.get('type')||'')&&h.get('access_token')&&h.get('refresh_token'))
      recovery={access_token:h.get('access_token'),refresh_token:h.get('refresh_token'),expires_in:+h.get('expires_in')||3600,expires_at:+h.get('expires_at')||0,fid:'',kind:h.get('type')};
    else if(h.get('error')||h.get('error_description'))linkError=String(h.get('error_description')||h.get('error')).slice(0,200);
    try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
  }

  /* ---------- HTTP ---------- */
  async function req(path,o={}){
    const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),15000);
    const h={apikey:KEY,Accept:'application/json'};
    if(o.body!==undefined)h['Content-Type']='application/json';
    if(o.token)h.Authorization='Bearer '+o.token;
    if(o.prefer)h.Prefer=o.prefer;
    let res;
    try{
      res=await fetch(BASE+path,{method:o.method||'GET',headers:h,body:o.body!==undefined?JSON.stringify(o.body):undefined,signal:ctl.signal,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'});
    }catch(e){throw new Erro('sem conexão',0,'offline')}
    finally{clearTimeout(timer)}
    const txt=await res.text();let data=null;
    try{data=txt?JSON.parse(txt):null}catch(e){}
    if(!res.ok){const d=data&&typeof data==='object'?data:{};throw new Erro(String(d.msg||d.message||d.error_description||d.error||res.statusText||'erro'),res.status,String(d.error_code||d.code||d.error||''))}
    return data;
  }
  async function token(){
    if(!ses)throw new Erro('sem sessão',401,'no_session');
    if(ses.expires_at-90>now())return ses.access_token;
    if(!refreshing)refreshing=(async()=>{
      try{
        const r=await req('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:{refresh_token:ses.refresh_token}});
        ses=fromAuth(r,ses.remember);persist();
      }catch(e){
        if(e.status===400||e.status===401||e.status===403){ses=null;pending=null;persist();emit('saiu','expirou')}
        throw e;
      }finally{refreshing=null}
    })();
    await refreshing;
    return ses.access_token;
  }
  async function authed(path,o={}){
    let tk=await token();
    try{return await req(path,{...o,token:tk})}
    catch(e){
      if(e.status===401&&ses){ses.expires_at=0;tk=await token();return await req(path,{...o,token:tk})}
      throw e;
    }
  }

  /* ---------- login ---------- */
  async function login(email,password,remember){
    const r=await req('/auth/v1/token?grant_type=password',{method:'POST',body:{email,password}});
    const s=fromAuth(r,remember);
    const u=await req('/auth/v1/user',{token:s.access_token});
    const f=(u&&Array.isArray(u.factors)?u.factors:[]).find(x=>x&&x.factor_type==='totp'&&x.status==='verified');
    if(f){pending={s,fid:String(f.id)};return {mfa:true}}
    ses=s;pending=null;persist();emit('entrou');
    return {ok:true};
  }
  async function verifyLogin(code){
    if(!pending)throw new Erro('o login expirou, entre de novo',400,'no_pending');
    const {s,fid}=pending;
    const ch=await req('/auth/v1/factors/'+enc(fid)+'/challenge',{method:'POST',token:s.access_token,body:{}});
    const r=await req('/auth/v1/factors/'+enc(fid)+'/verify',{method:'POST',token:s.access_token,body:{challenge_id:ch&&ch.id,code}});
    ses=fromAuth(r,s.remember);pending=null;persist();emit('entrou');
    return {ok:true};
  }
  /* sessão com senha só (aal1) numa conta que já tem 2 etapas: pede o código */
  async function needsMfa(){
    if(!ses)return false;
    if((claims(ses.access_token)||{}).aal==='aal2')return false;
    const u=await authed('/auth/v1/user');
    const f=(u&&Array.isArray(u.factors)?u.factors:[]).find(x=>x&&x.factor_type==='totp'&&x.status==='verified');
    if(!f)return false;
    pending={s:{...ses,access_token:await token()},fid:String(f.id)};
    return true;
  }
  const cancelLogin=()=>{pending=null};
  async function logout(){
    let tk=null;
    if(ses){try{tk=await token()}catch(e){}}
    ses=null;pending=null;persist();
    if(tk){try{await req('/auth/v1/logout?scope=local',{method:'POST',token:tk})}catch(e){}}
    emit('saiu','logout');
  }

  /* ---------- esqueci a senha ---------- */
  async function forgot(email){
    await req('/auth/v1/recover?redirect_to='+enc(location.origin+location.pathname),{method:'POST',body:{email}});
  }
  async function recoveryNeedsCode(){
    if(!recovery)return false;
    const u=await req('/auth/v1/user',{token:recovery.access_token});
    const f=(u&&Array.isArray(u.factors)?u.factors:[]).find(x=>x&&x.factor_type==='totp'&&x.status==='verified');
    recovery.fid=f?String(f.id):'';
    return !!f;
  }
  async function setNewPassword(password,code){
    if(!recovery)throw new Erro('o link expirou',400,'no_pending');
    let s=fromAuth(recovery,true);
    if(recovery.fid){
      const ch=await req('/auth/v1/factors/'+enc(recovery.fid)+'/challenge',{method:'POST',token:s.access_token,body:{}});
      s=fromAuth(await req('/auth/v1/factors/'+enc(recovery.fid)+'/verify',{method:'POST',token:s.access_token,body:{challenge_id:ch&&ch.id,code}}),true);
    }
    await req('/auth/v1/user',{method:'PUT',token:s.access_token,body:{password}});
    recovery=null;ses=s;pending=null;persist();emit('entrou');
  }

  /* ---------- verificação em duas etapas (TOTP) ---------- */
  async function factors(){
    const u=await authed('/auth/v1/user');
    return (u&&Array.isArray(u.factors)?u.factors:[]).filter(x=>x&&x.factor_type==='totp');
  }
  async function enroll(){
    for(const f of await factors())if(f.status!=='verified'){try{await authed('/auth/v1/factors/'+enc(f.id),{method:'DELETE'})}catch(e){}}
    const r=await authed('/auth/v1/factors',{method:'POST',body:{factor_type:'totp',friendly_name:'Farol '+Date.now().toString(36),issuer:'Farol'}});
    return {id:String(r&&r.id||''),qr:String(r&&r.totp&&r.totp.qr_code||''),secret:String(r&&r.totp&&r.totp.secret||'')};
  }
  async function confirmEnroll(fid,code){
    const ch=await authed('/auth/v1/factors/'+enc(fid)+'/challenge',{method:'POST',body:{}});
    const r=await authed('/auth/v1/factors/'+enc(fid)+'/verify',{method:'POST',body:{challenge_id:ch&&ch.id,code}});
    ses=fromAuth(r,ses.remember);persist();
  }
  async function unenroll(fid){await authed('/auth/v1/factors/'+enc(fid),{method:'DELETE'})}

  /* ---------- dados (o RLS no banco garante que cada conta só vê a própria linha) ---------- */
  const T='/rest/v1/trilha_estado',K='/rest/v1/trilha_capas';
  async function pull(){
    const r=await authed(T+'?select=estado,ts&limit=1');
    return Array.isArray(r)&&r[0]&&r[0].estado&&typeof r[0].estado==='object'?{estado:r[0].estado,ts:+r[0].ts||0}:null;
  }
  /* grava só se o que está no servidor for mais velho (ts menor): um aparelho atrasado nunca apaga o mais novo */
  async function push(estado,ts,depth){
    const r=await authed(T+'?user_id=eq.'+enc(ses.uid)+'&ts=lt.'+ts+'&select=ts',{method:'PATCH',body:{estado,ts},prefer:'return=representation'});
    if(Array.isArray(r)&&r.length)return {ok:true};
    const cur=await pull();
    if(cur&&cur.ts>=ts)return {newer:cur};
    if(cur)return {ok:true};
    try{await authed(T,{method:'POST',body:{user_id:ses.uid,estado,ts},prefer:'return=minimal'});return {ok:true}}
    catch(e){if(e.status===409&&!depth)return push(estado,ts,1);throw e}
  }
  const HT='/rest/v1/trilha_historico';
  async function historico(){const r=await authed(HT+'?select=id,criado_em,lidos,datas&order=criado_em.desc&limit=60');return Array.isArray(r)?r:[]}
  async function historicoEstado(id){if(!/^\d{1,18}$/.test(String(id)))return null;const r=await authed(HT+'?select=estado,ts&id=eq.'+id+'&limit=1');return Array.isArray(r)&&r[0]&&r[0].estado&&typeof r[0].estado==='object'?r[0]:null}
  async function capas(ids){
    if(!ids.length)return [];
    const r=await authed(K+'?select=livro_id,imagem,versao&livro_id=in.('+ids.map(enc).join(',')+')');
    return Array.isArray(r)?r:[];
  }
  async function putCapa(id,imagem,versao){
    await authed(K+'?on_conflict=user_id,livro_id',{method:'POST',body:{user_id:ses.uid,livro_id:id,imagem,versao},prefer:'resolution=merge-duplicates,return=minimal'});
  }
  async function delCapa(id){await authed(K+'?livro_id=eq.'+enc(id),{method:'DELETE',prefer:'return=minimal'})}

  /* ---------- v23: conta ---------- */
  /* trocar a senha: confere a atual entrando de novo (essa sessão extra sai na hora) e grava a nova
     com a sessão de agora, que já tem as duas etapas quando a conta usa. current_password vai junto
     para o caso de o projeto exigir a senha atual no próprio servidor. */
  async function changePassword(atual,nova){
    if(!ses)throw new Erro('sem sessão',401,'no_session');
    let tmp=null;
    try{tmp=await req('/auth/v1/token?grant_type=password',{method:'POST',body:{email:ses.email,password:atual}})}
    catch(e){if(e.status===400)throw new Erro('senha atual errada',400,'wrong_password');throw e}
    if(tmp&&typeof tmp.access_token==='string'){try{await req('/auth/v1/logout?scope=local',{method:'POST',token:tmp.access_token})}catch(e){}}
    await authed('/auth/v1/user',{method:'PUT',body:{password:nova,current_password:atual}});
  }
  async function logoutOthers(){await authed('/auth/v1/logout?scope=others',{method:'POST'})}
  /* apaga a conta pela função apagar_minha_conta (supabase/conta.sql); as tabelas apagam junto */
  async function deleteAccount(){
    await authed('/rest/v1/rpc/apagar_minha_conta',{method:'POST',body:{}});
    ses=null;pending=null;persist();emit('saiu','apagou');
  }
  async function feedback(o){await authed('/rest/v1/trilha_comentarios',{method:'POST',body:o,prefer:'return=minimal'})}

  return Object.freeze({
    configured,problem,Erro,on,
    logged:()=>!!ses,
    email:()=>ses?ses.email:'',
    uid:()=>ses?ses.uid:'',
    aal:()=>ses?String((claims(ses.access_token)||{}).aal||''):'',
    login,verifyLogin,needsMfa,cancelLogin,logout,historico,historicoEstado,
    forgot,recoveryNeedsCode,setNewPassword,
    recoveryPending:()=>!!recovery,
    recoveryKind:()=>recovery?String(recovery.kind||'recovery'):'',
    recoveryEmail:()=>recovery?String((claims(recovery.access_token)||{}).email||''):'',
    changePassword,logoutOthers,deleteAccount,feedback,
    linkError:()=>linkError,
    factors,enroll,confirmEnroll,unenroll,
    pull,push,capas,putCapa,delCapa
  });
})();
