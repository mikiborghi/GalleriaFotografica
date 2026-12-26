/*
  COME AGGIUNGERE LE TUE FOTO:
  1. Carica le immagini nelle cartelle dentro "images".
  2. Aggiungi o modifica gli album qui sotto.
  3. Usa percorsi relativi, ad esempio "images/viaggio/foto-1.jpg".
  4. Salva e fai commit su GitHub: il sito si aggiornerà.
*/
const albums = [
  {
    id: "album-esempio",
    title: "Workshop Bergamo",
    date: "2026",
    cover: "images/album-esempio/bergamo-1.jpg",
    photos: [
      {
        src: "images/album-esempio/bergamo-1.jpg",
        caption: "bergamo-1"
      },
      {
        src: "images/album-esempio/bergamo-2.jpg",
        caption: "bergamo-2"
      },
      {
        src: "images/album-esempio/bergamo-3.jpg",
        caption: "bergamo-3"
      }
    ]
  }
];

const albumGrid = document.getElementById("album-grid");
const galleryView = document.getElementById("gallery-view");
const albumsSection = document.getElementById("albums");
const photoGrid = document.getElementById("photo-grid");
const lightbox = document.getElementById("lightbox");
let activeAlbum = null;
let activePhotoIndex = 0;

document.getElementById("year").textContent = new Date().getFullYear();

function renderAlbums() {
  albumGrid.innerHTML = "";
  albums.forEach((album, index) => {
    const card = document.createElement("button");
    card.className = "album-card";
    card.type = "button";
    card.innerHTML = `
      <div class="album-cover">
        <img src="${escapeAttr(album.cover || album.photos[0]?.src || "")}" alt="${escapeAttr(album.title)}" loading="lazy">
        <span class="album-number">${String(index + 1).padStart(2, "0")}</span>
      </div>
      <div class="album-meta">
        <div><h3>${escapeHtml(album.title)}</h3><p>${escapeHtml(album.date || "")}</p></div>
        <span class="album-count">${album.photos.length} FOTO</span>
      </div>`;
    card.addEventListener("click", () => openAlbum(album.id));
    albumGrid.appendChild(card);
  });
}

function openAlbum(id) {
  activeAlbum = albums.find(album => album.id === id);
  if (!activeAlbum) return;
  document.getElementById("gallery-title").textContent = activeAlbum.title;
  document.getElementById("gallery-description").textContent = activeAlbum.description || "";
  photoGrid.innerHTML = "";
  document.getElementById("empty-message").classList.toggle("hidden", activeAlbum.photos.length > 0);
  activeAlbum.photos.forEach((photo, index) => {
    const button = document.createElement("button");
    button.className = "photo-tile";
    button.type = "button";
    button.setAttribute("aria-label", `Apri fotografia ${index + 1}`);
    button.innerHTML = `<img src="${escapeAttr(photo.src)}" alt="${escapeAttr(photo.caption || activeAlbum.title)}" loading="lazy">`;
    button.addEventListener("click", () => showPhoto(index));
    photoGrid.appendChild(button);
  });
  albumsSection.classList.add("hidden");
  galleryView.classList.remove("hidden");
  galleryView.scrollIntoView({ behavior: "smooth", block: "start" });
}

function showPhoto(index) {
  if (!activeAlbum || !activeAlbum.photos.length) return;
  activePhotoIndex = (index + activeAlbum.photos.length) % activeAlbum.photos.length;
  const photo = activeAlbum.photos[activePhotoIndex];
  const image = document.getElementById("lightbox-image");
  image.src = photo.src;
  image.alt = photo.caption || activeAlbum.title;
  document.getElementById("lightbox-caption").textContent = photo.caption || `${activeAlbum.title} · ${activePhotoIndex + 1}/${activeAlbum.photos.length}`;
  const download = document.getElementById("download-photo");
  download.href = photo.src;
  download.download = filenameFromUrl(photo.src);
  lightbox.classList.remove("hidden");
}
function closeLightbox() { lightbox.classList.add("hidden"); }
function filenameFromUrl(url) {
  try { return decodeURIComponent(new URL(url, location.href).pathname.split("/").pop()) || "fotografia.jpg"; }
  catch { return "fotografia.jpg"; }
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
}
function escapeAttr(value) { return escapeHtml(value); }

document.getElementById("back-button").addEventListener("click", () => {
  galleryView.classList.add("hidden");
  albumsSection.classList.remove("hidden");
  albumsSection.scrollIntoView({ behavior: "smooth", block: "start" });
});
document.getElementById("close-lightbox").addEventListener("click", closeLightbox);
document.getElementById("prev-photo").addEventListener("click", () => showPhoto(activePhotoIndex - 1));
document.getElementById("next-photo").addEventListener("click", () => showPhoto(activePhotoIndex + 1));
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => {
  if (lightbox.classList.contains("hidden")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showPhoto(activePhotoIndex - 1);
  if (event.key === "ArrowRight") showPhoto(activePhotoIndex + 1);
});

document.getElementById("download-album").addEventListener("click", async () => {
  if (!activeAlbum) return;
  const button = document.getElementById("download-album");
  if (!window.JSZip) {
    alert("Impossibile preparare lo ZIP: controlla la connessione internet e riprova.");
    return;
  }
  button.disabled = true;
  button.textContent = "Preparazione...";
  try {
    const zip = new JSZip();
    const folder = zip.folder(activeAlbum.title.replace(/[\\/:*?"<>|]/g, "-"));
    const results = await Promise.all(activeAlbum.photos.map(async (photo, index) => {
      const response = await fetch(photo.src);
      if (!response.ok) throw new Error("Download non riuscito");
      const blob = await response.blob();
      const name = filenameFromUrl(photo.src) || `foto-${index + 1}.jpg`;
      folder.file(`${String(index + 1).padStart(2, "0")}-${name}`, blob);
    }));
    const content = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(content);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${activeAlbum.title.replace(/[\\/:*?"<>|]/g, "-")}.zip`;
    link.click();
    URL.revokeObjectURL(url);
  } catch (error) {
    alert("Non è stato possibile scaricare tutte le foto. Se usi immagini da siti esterni, il sito che le ospita potrebbe bloccare il download ZIP. Carica le immagini nella cartella images del progetto.");
  } finally {
    button.disabled = false;
    button.textContent = "↓ Scarica album (.zip)";
  }
});

renderAlbums();
