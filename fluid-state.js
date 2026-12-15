/* 활동지와 돌아오기 주소에는 교사가 시범으로 보여 준 값만 기록한다. */
(() => {
 const args=new URLSearchParams(location.search);
 const get=id=>document.getElementById(id);
 const pressure=get('benchRun');
 const step=get('stepBtn');
 if(!pressure && !step)return;
 let measured=false,observed=null;
 if(pressure){
   for(const id of ['pIn','qIn']){
     const el=get(id),value=Number(args.get(id));
     if(args.has(id)&&Number.isInteger(value)&&value>=Number(el.min)&&value<=Number(el.max))el.value=String(value);
     el.oninput();
     el.addEventListener('input',()=>{measured=false;bench(false)});
   }
   measured=args.get('tested')==='1';bench(measured);
   pressure.addEventListener('click',()=>measured=true);
 }else{
   const stage=Number(args.get('stage'));
   if(Number.isInteger(stage)&&stage>=1&&stage<=5){upto=stage;drawStep()}
   const preset=args.get('trace');
   if(preset==='0'||preset==='1'){
     observed=preset;get('faultB1').checked=preset==='1';get('runBtn').onclick();
   }
   get('runBtn').addEventListener('click',()=>observed=get('faultB1').checked?'1':'0');
 }
 function retain(e){
   const a=e.target.closest('a[href]');
   if(!a)return;
   const url=new URL(a.href);
   if(url.pathname!==location.pathname||!url.searchParams.has('source-slide'))return;
   const dst=url.searchParams;
   if(pressure){
    dst.set('pIn',pIn.value);dst.set('qIn',qIn.value);dst.set('tested',measured?'1':'0');
   }else{
    dst.set('stage',String(upto));
    if(observed!==null)dst.set('trace',observed);
   }
   a.href=url.href;
 }
 document.addEventListener('click',retain,true);
 document.addEventListener('auxclick',retain,true);
})();