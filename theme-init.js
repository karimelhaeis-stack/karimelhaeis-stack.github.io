/* Runs before first paint: sets the theme from saved choice or system setting (no flash of the wrong theme). */
(function(){var d=document.documentElement,t="dark";try{var s=localStorage.getItem("theme");if(s==="light"||s==="dark")t=s;else if(window.matchMedia&&matchMedia("(prefers-color-scheme: light)").matches)t="light"}catch(e){}
d.setAttribute("data-theme",t)})();
