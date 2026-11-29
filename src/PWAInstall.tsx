import {useEffect} from "react";
import {Download} from "lucide-react";
import {Link} from "react-router-dom";

export default function PWAInstall(){
 useEffect(()=>{
  // Keep the website installable through the browser's native menu, but do not
  // hijack the site's primary Install app action with the PWA install prompt.
  const isSearchCrawler=/Googlebot|Google-InspectionTool|bingbot|BingPreview|DuckDuckBot|Slurp|YandexBot/i.test(navigator.userAgent);
  if(!isSearchCrawler&&"serviceWorker" in navigator&&window.isSecureContext){
   const register=()=>{void navigator.serviceWorker.register("/sw.js",{scope:"/"}).catch(error=>console.warn("PWA service worker registration failed",error));};
   if(document.readyState==="complete")register();else window.addEventListener("load",register,{once:true});
  }
 },[]);
 return <Link to="/app" className="pwa-install-button"><Download size={15}/> Install app</Link>;
}
