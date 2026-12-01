const ARABP2P_USER = "somato";
const ARABP2P_PASS = "ARu9A8WhudqniQk";
let isLoggedIn = false;

async function login() {
  if (isLoggedIn) return;
  try {
    await fetch("https://arabp2p.net/index.php?page=login", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ uid: ARABP2P_USER, pwd: ARABP2P_PASS })
    });
    isLoggedIn = true;
  } catch (err) {
    console.error(err);
  }
}

async function searchArabP2P(query) {
  await login();
  try {
    const res = await fetch(`https://arabp2p.net/index.php?page=torrents&search=${encodeURIComponent(query)}`);
    const html = await res.text();
    
    const streams = [];
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");
    
    const rows = doc.querySelectorAll("table.torrent_list tr");
    rows.forEach(row => {
      const titleEl = row.querySelector("a[href*='page=torrent-details']");
      const downloadEl = row.querySelector("a[href*='page=download']");
      
      if (titleEl && downloadEl) {
        streams.push({
          name: "ArabP2P",
          title: titleEl.textContent.trim(),
          url: "https://arabp2p.net/" + downloadEl.getAttribute("href")
        });
      }
    });
    
    return streams;
  } catch (err) {
    return [];
  }
}

window.nuvioScraper = {
  name: "ArabP2P Scraper",
  version: "1.0.0",
  getStreams: async (title) => {
    return await searchArabP2P(title);
  }
};
