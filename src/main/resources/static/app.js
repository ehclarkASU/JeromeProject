const fallbackImage = "/images/UV_Open_Pit.png";

const feats = [
  {
    id: "uv-open-pit",
    name: "United Verde Open Pit",
    type: "Mining",
    year: 1929,
    coords: [34.75223762452961, -112.12397892196486],
    detail:
      "The United Verde Open Pit transformed Jerome into a massive industrial copper landscape, reshaping its environment and deepening the town's economic dependence on mining.",
    image: "/images/UV_Open_Pit_1935.png",
    images: [
      "/images/UV_Open_Pit.png",
      "/images/UV_Open_Pit_1935.png"
    ]
  },
  {
      id: "uv-Panorama",
      name: "Jerome in 1909: A Copper Boom town on the Edge",
      type: "Civic",
      year: 1909,
      coords: [34.753191971337145, -112.12015056872295],
      detail:
        "In 1909, Jerome was a booming copper town built into the steep slopes of Cleopatra Hill, its landscape dominated by the United Verde smelter, terraced housing, rail lines, and engineered retaining works that supported rapid industrial growth.",
      image: "/images/UV_Early_1883.png",
      images: [
          "/images/UV_Panorama_1909.png",
          "/images/UV_Panorama_West_1909.png"
      ]
  },
  {
    id: "uv-main-shaft",
    name: "United Verde Copper Company was incorporated",
    type: "Mining",
    year: 1883,
    coords: [34.7516, -112.1135],
    detail:
      "formalized large-scale copper mining operations in Jerome, transforming the small mining camp into one of Arizona’s most productive and economically significant mining towns.",
    image: "/images/UV_Early_1883.png",
    images: [
      "/images/UV_Early_1883.png"
    ]
  },
  {
    id: "smelter-network",
    name: "Jerome Smelter and Ore Handling",
    type: "Processing",
    year: 1888,
    coords: [34.74417, -112.11667],
    detail:
      "On-site ore concentration and smelting cut transport load and made high-volume mining practical.",
    image: "/images/UV_Smelter_Jerome_1888.jpg"
  },
  {
    id: "narrow-gauge-link",
    name: "Verde Valley Railway Link",
    type: "Transport",
    year: 1912,
    coords: [34.7704, -112.0606],
    detail:
      "Rail connections moved ore, coke, timber, and workers between Jerome, Clarkdale, and regional lines.",
    image: "/images/UV_Railways.png",
    images: ["/images/UV_Railways.png"]
  },
  {
    id: "electric-locomotive",
    name: "Electrifying the Underground: Modern Mining in Jerome",
    type: "Transport",
    year: 1915,
    coords: [34.75082952434779, -112.12304735446385],
    detail:
      "Steep road engineering kept supplies moving up and down Mingus Mountain year-round.",
    image: "/images/UV_Electric_Locomotive_1915.png"
  },
  {
    id: "switchback-roads",
    name: "Mountain Switchback Roads",
    type: "Transport",
    year: 1915,
    coords: [34.7448, -112.1149],
    detail:
      "erome’s electric mine locomotives hauled ore through underground tunnels, increasing efficiency and marking the town’s shift toward modern.",
    image: "/images/UV_Switchbacks.png"
  },
  {
    id: "side-dump",
    name: "Heavy Haulage: The 1935 Side-Dump Truck in Jerome",
    type: "Transport",
    year: 1935,
    coords: [34.75555435064115, -112.12652349727057],
    detail:
      "side-dump trucks like this one improved material transport around Jerome’s mining operations, allowing faster and more controlled unloading of ore and waste on the town’s steep, rugged terrain.",
    image: "/images/UV_Side_Dump_1935.png"
  },
  {
    id: "little-daisy",
    name: "Little Daisy Hotel",
    type: "Civic",
    year: 1938,
    coords: [34.75436544077235, -112.11437627180652],
    detail:
      "Prominent hillside lodging house built to serve miners and visitors, reflecting the town’s copper-mining prosperity and rugged mountain character.",
    image: "/images/UV_Little_Daisy_Hotel_1938.png"
  },
  {
    id: "jerome-hospital",
    name: "United Verde Hospital",
    type: "Civic",
    year: 1926,
    coords: [34.74764165007218, -112.11499180137285],
    detail:
      "A hilltop hospital engineered for heavy-use mining conditions and rapid emergency response.",
    image: "/images/UV_Hospital.png"
  },
  {
    id: "hillside-terraces",
    name: "Hillside Terraces and Retaining Works",
    type: "Structural",
    year: 1918,
    coords: [34.7504, -112.113],
    detail:
      "Retaining walls and stepped construction stabilized buildings on Jerome's steep terrain.",
    image: "/images/UV_Retaining_Works.jpg"
  }
];

const typePalette = {
  Mining: "#ca6702",
  Processing: "#b35f1f",
  Transport: "#005f73",
  Water: "#0a9396",
  Civic: "#9b2226",
  Structural: "#6c757d"
};

const state = {
  maxYear: 1950,
  type: "All",
  selectedId: null
};

const map = L.map("map", { zoomControl: false }).setView([34.7497, -112.1127], 14);
L.control.zoom({ position: "bottomright" }).addTo(map);

L.tileLayer(
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  {
    maxZoom: 19,
    attribution: "Tiles &copy; Esri, Maxar, Earthstar Geographics, and the GIS User Community"
  }
).addTo(map);

const markerLayer = L.layerGroup().addTo(map);
const railwayLayer = L.layerGroup().addTo(map);
const markerById = new Map();

// Approximate route segments linking Jerome and Clarkdale rail infrastructure.
const railwaySegments = [
  [
    [34.7522, -112.124],
    [34.7585, -112.1125],
    [34.7648, -112.0975],
    [34.7704, -112.0606]
  ],
  [
    [34.7704, -112.0606],
    [34.7768, -112.0508],
    [34.7835, -112.0452]
  ]
];

const railwayStyles = {
  base: {
    color: "#425f6b",
    weight: 4,
    opacity: 0.45
  },
  baseTrack: {
    color: "#d9dfe4",
    weight: 1.8,
    opacity: 0.35
  },
  active: {
    color: "#f4a261",
    weight: 7,
    opacity: 0.95
  },
  activeTrack: {
    color: "#fff1d6",
    weight: 3,
    opacity: 0.9
  }
};

const yearSlider = document.getElementById("yearSlider");
const yearValue = document.getElementById("yearValue");
const featList = document.getElementById("featList");
const typeFilters = document.getElementById("typeFilters");
const featGallery = document.getElementById("featGallery");

const uniqueTypes = [...new Set(feats.map((feat) => feat.type))];
["All", ...uniqueTypes].forEach((type) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "chip";
  button.textContent = type;
  button.addEventListener("click", () => {
    state.type = type;
    syncFilterUI();
    render();
  });
  typeFilters.append(button);
});

yearSlider.addEventListener("input", () => {
  state.maxYear = Number(yearSlider.value);
  yearValue.textContent = String(state.maxYear);
  render();
});

function filteredFeats() {
  return feats
    .filter((feat) => feat.year <= state.maxYear)
    .filter((feat) => state.type === "All" || feat.type === state.type)
    .sort((a, b) => a.year - b.year);
}

function getFeatImages(feat) {
  const images = Array.isArray(feat.images) ? feat.images.filter(Boolean) : [];
  if (images.length > 0) {
    return images;
  }
  if (feat.image) {
    return [feat.image];
  }
  return [fallbackImage];
}

function syncFilterUI() {
  for (const chip of typeFilters.querySelectorAll(".chip")) {
    chip.classList.toggle("active", chip.textContent === state.type);
  }
}

function resolveSelectedFeat(visibleFeats) {
  if (visibleFeats.length === 0) {
    state.selectedId = null;
    return null;
  }

  const selected = visibleFeats.find((feat) => feat.id === state.selectedId);
  if (selected) {
    return selected;
  }

  state.selectedId = visibleFeats[0].id;
  return visibleFeats[0];
}

function focusFeat(feat) {
  state.selectedId = feat.id;
  render();
  const marker = markerById.get(feat.id);
  if (marker) {
    map.flyTo(feat.coords, 15, { duration: 0.6 });
    marker.openPopup();
  }
}

function renderList(visibleFeats, selectedFeat) {
  featList.innerHTML = "";
  if (visibleFeats.length === 0) {
    const item = document.createElement("li");
    item.className = "empty";
    item.textContent = "No feats match this filter yet.";
    featList.append(item);
    return;
  }

  visibleFeats.forEach((feat) => {
    const item = document.createElement("li");
    item.className = "feat-item";
    const button = document.createElement("button");
    button.type = "button";
    button.classList.toggle("active", selectedFeat && selectedFeat.id === feat.id);
    button.innerHTML = `<span class="feat-name">${feat.name}</span><span class="feat-meta">${feat.type} | ${feat.year}</span>`;
    button.addEventListener("click", () => focusFeat(feat));
    item.append(button);
    featList.append(item);
  });
}

function renderMarkers(visibleFeats, selectedFeat) {
  markerLayer.clearLayers();
  markerById.clear();

  visibleFeats.forEach((feat) => {
    const popupImage = getFeatImages(feat)[0];
    const marker = L.circleMarker(feat.coords, {
      radius: selectedFeat && selectedFeat.id === feat.id ? 11 : 9,
      color: "#1f2933",
      weight: 1.25,
      fillColor: typePalette[feat.type] || "#ca6702",
      fillOpacity: 0.92
    });
    marker.bindPopup(
      `<strong>${feat.name}</strong><br>${feat.year} | ${feat.type}<br>${feat.detail}<br><img src="${popupImage}" alt="${feat.name}" style="margin-top:6px;width:100%;max-width:260px;height:120px;object-fit:cover;border-radius:6px;" onerror="this.src='${fallbackImage}'">`
    );
    marker.on("click", () => {
      state.selectedId = feat.id;
      render();
      const selectedMarker = markerById.get(feat.id);
      if (selectedMarker) {
        selectedMarker.openPopup();
      }
    });
    marker.addTo(markerLayer);
    markerById.set(feat.id, marker);
  });
}

function renderRailways(selectedFeat) {
  railwayLayer.clearLayers();
  const highlightRailways = selectedFeat && selectedFeat.id === "narrow-gauge-link";
  const railStyle = highlightRailways ? railwayStyles.active : railwayStyles.base;
  const trackStyle = highlightRailways ? railwayStyles.activeTrack : railwayStyles.baseTrack;

  railwaySegments.forEach((segment) => {
    L.polyline(segment, railStyle).addTo(railwayLayer);
    L.polyline(segment, trackStyle).addTo(railwayLayer);
  });
}

function renderGallery(selectedFeat) {
  featGallery.innerHTML = "";
  if (!selectedFeat) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No feat images match this filter yet.";
    featGallery.append(empty);
    return;
  }

  const galleryImages = getFeatImages(selectedFeat);
  let galleryIndex = 0;
  const focus = document.createElement("article");
  focus.className = "gallery-focus";
  focus.innerHTML = `
    <div class="gallery-media-shell">
      <img class="gallery-focus-media" src="" alt="">
      <button class="gallery-arrow gallery-arrow-prev" type="button" aria-label="Previous photo">&#10094;</button>
      <button class="gallery-arrow gallery-arrow-next" type="button" aria-label="Next photo">&#10095;</button>
      <p class="gallery-photo-index" aria-live="polite"></p>
    </div>
    <div class="gallery-focus-body">
      <p class="gallery-kicker">${selectedFeat.type} | ${selectedFeat.year}</p>
      <h3 class="gallery-focus-title">${selectedFeat.name}</h3>
      <p class="gallery-focus-detail">${selectedFeat.detail}</p>
      <button class="gallery-focus-action" type="button">Center on Map</button>
    </div>
  `;

  const media = focus.querySelector(".gallery-focus-media");
  const prevArrow = focus.querySelector(".gallery-arrow-prev");
  const nextArrow = focus.querySelector(".gallery-arrow-next");
  const photoIndex = focus.querySelector(".gallery-photo-index");

  function syncGalleryImage() {
    const imagePath = galleryImages[galleryIndex] || fallbackImage;
    media.src = imagePath;
    media.alt = `${selectedFeat.name} photo ${galleryIndex + 1}`;
    photoIndex.textContent = `${galleryIndex + 1} / ${galleryImages.length}`;
    const hasMultipleImages = galleryImages.length > 1;
    prevArrow.disabled = !hasMultipleImages;
    nextArrow.disabled = !hasMultipleImages;
  }

  media.addEventListener("error", () => {
    media.src = fallbackImage;
  });

  prevArrow.addEventListener("click", () => {
    galleryIndex = (galleryIndex - 1 + galleryImages.length) % galleryImages.length;
    syncGalleryImage();
  });

  nextArrow.addEventListener("click", () => {
    galleryIndex = (galleryIndex + 1) % galleryImages.length;
    syncGalleryImage();
  });

  syncGalleryImage();

  focus.querySelector(".gallery-focus-action").addEventListener("click", () => {
    const marker = markerById.get(selectedFeat.id);
    if (marker) {
      map.flyTo(selectedFeat.coords, 15, { duration: 0.6 });
      marker.openPopup();
    }
  });

  featGallery.append(focus);
}

function render() {
  const visibleFeats = filteredFeats();
  const selectedFeat = resolveSelectedFeat(visibleFeats);
  renderRailways(selectedFeat);
  renderMarkers(visibleFeats, selectedFeat);
  renderList(visibleFeats, selectedFeat);
  renderGallery(selectedFeat);
}

syncFilterUI();
render();
