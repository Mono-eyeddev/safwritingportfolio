/* React, motion and theme setup. Rarely needs editing. */
const {useState,useEffect,useRef,useMemo}=React;
const html=htm.bind(React.createElement);
const FM=window.Motion||{};
const MD=FM.motion?FM.motion.div:'div';
const Presence=FM.AnimatePresence||React.Fragment;
const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const initTheme=()=>{try{const t=localStorage.getItem('theme');if(t)return t}catch(e){}return matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'};
document.documentElement.dataset.theme=initTheme();

