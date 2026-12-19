// Only refresh a blank start screen. Never discard an imported save.
async function checkDashboardBuild(){
 if(s || !location.protocol.startsWith('http'))return
 try{
  const response=await fetch('build.json',{cache:'no-store'})
  if(!response.ok)return
  const {build}=await response.json()
  const url=new URL(location.href)
  if(!s && /^[a-f0-9]{14}$/.test(build) && build!==document.querySelector('meta[name="build"]').content && url.searchParams.get('build')!==build){
   url.searchParams.set('build',build)
   location.replace(url.href)
  }
 }catch{ /* Unavailable network. Keep the loaded dashboard usable. */ }
}
window.addEventListener('pageshow',checkDashboardBuild)
