// Capture a pristine copy once. Never export a running scene, live fields or the editor.
;(()=>{
 const source=document.documentElement.cloneNode(true)
 for(const el of source.querySelectorAll('#custom,#customize,#authorTools'))el.remove()
 const byId=id=>document.getElementById(id)
 const storeKey='noel.to.'+location.pathname
 const dialog=byId('customize'),input=byId('to'),meta=document.querySelector('meta[name=recipient]')
 const label=()=>input.value.trim()||'旅行者'
 const preview=()=>{byId('salute').textContent=label()+'，圣诞快乐！'}
 const save=()=>{
   meta.content=label()
   try{localStorage.setItem(storeKey,meta.content)}catch{}
   dialog.close()
   window.dispatchEvent(new Event('nameChanged'))
 }
 try{meta.content=localStorage.getItem(storeKey)||meta.content}catch{}
 byId('custom').onclick=()=>{
   input.value=meta.content
   preview();dialog.showModal()
   input.focus();input.select()
 }
 byId('closeEditor').onclick=()=>dialog.close()
 input.addEventListener('input',preview)
 byId('applyName').onclick=save
 byId('recipientForm').onsubmit=e=>{
   e.preventDefault()
   save()
   source.querySelector('meta[name=recipient]').content=meta.content
   const html='<!doctype html>\n'+source.outerHTML
   const file=new Blob([html],{type:'text/html;charset=utf-8'})
   const link=document.createElement('a')
   link.download='雷樱圣夜·圣诞礼物.html'
   link.href=URL.createObjectURL(file)
   document.body.appendChild(link)
   link.click();link.remove()
   setTimeout(()=>URL.revokeObjectURL(link.href),30000)
   window.dispatchEvent(new Event('giftExported'))
 }
})()

