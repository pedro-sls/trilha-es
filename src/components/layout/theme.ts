export const THEME_STORAGE_KEY = "trilha-es:theme";

/** Runs while the HTML is parsed, so a saved theme applies before the first paint. */
export const THEME_SCRIPT = `try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
