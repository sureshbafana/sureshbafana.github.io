/* Runs before paint: skip the intro loader after the first visit in this tab. */
try { if (sessionStorage.getItem("sb-seen")) document.documentElement.classList.add("no-loader"); } catch (e) {}
