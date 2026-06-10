/* =========================================================
   A Semester in Dornbirn — interactive map script
   Uses d3-geo + topojson-client for projecting real country
   shapes, then layers stylized dots on top.
   ========================================================= */

// ---------- Place data ----------
const PLACES = [
  {
    id: "dornbirn",
    name: "Dornbirn",
    region: "Vorarlberg, Austria",
    coords: [9.7432, 47.4125], // [lng, lat]
    photos: [
      "images/Dornbirn.jpeg",
      "images/Dornbirn1.jpeg",
      "images/Dornbirn2.jpeg",
      "images/Dornbirn3.jpeg",
      "images/Dornbirn4.jpeg",
      "images/Dornbirn5.jpeg",
    ],
    description:
      "My home base for the semester. Most mornings I walked past the Marktplatz and the painted Rotes Haus on my way to uni. Evenings ended along the Dornbirner Ach or up the Karren, looking out over the Rhine valley. After a few weeks the small rituals became mine too: bread from the bakery, a proper Grüß Gott for the shopkeeper.",
    culture:
      "Shops close on Sundays here, lunch is a real break, and nobody apologises for slowing down. In the seminars we discussed Gemütlichkeit as a core Austrian value, and in Dornbirn I saw what it looks like in practice: people choose quality of life over convenience. I also noticed how proud people in Vorarlberg are of their region, their dialect and their own way of doing things. Being Austrian means something different here than it does in Vienna.",
    labelOffset: [10, 4],
  },
  {
    id: "lech",
    name: "Lech",
    region: "Arlberg, Austria",
    coords: [10.1400, 47.2083],
    photos: ["images/Lech.jpeg", "images/Lech1.jpeg"],
    description:
      "A weekend up in the Arlberg, where the road ends and the snow stays late into spring. We walked through the village, watched skiers come down into the valley and paid too much for hot chocolate that turned out to be worth it.",
    culture:
      "Lech is famous worldwide and has about 1,500 residents. Tourism is a pillar of the Austrian economy, but villages like this protect their scale and character. Many hotels here have been run by the same families for generations.",
    labelOffset: [10, 4],
  },
  {
    id: "st-anton",
    name: "St. Anton",
    region: "Tirol, Austria",
    coords: [10.2683, 47.1283],
    photos: [
      "images/st.Anton.jpeg",
      "images/st.Anton1.jpeg",
      "images/st.Anton2.jpeg",
    ],
    description:
      "Skiing on the Arlberg, where modern ski technique was invented. Standing above the treeline with mountains on all sides was one of the highlights of my semester. Afterwards came my first proper après-ski.",
    culture:
      "Children in Tirol ski before they can ride a bike. The sport sits at the centre of village life, the economy and local pride. Après-ski showed me another side of Austria: loud, social and at ease, a big contrast with the reserved politeness I knew from daily life in Dornbirn.",
    labelOffset: [10, 4],
  },
  {
    id: "feldkirch",
    name: "Feldkirch",
    region: "Vorarlberg, Austria",
    coords: [9.6000, 47.2381],
    photos: ["images/Feldkirch.jpeg"],
    description:
      "A walk through the medieval old town: the town gates, the narrow arcades and the Schattenburg castle above the rooftops. It looks like a film set, but people live here, shop here and argue about parking spots.",
    culture:
      "Buildings from the thirteenth century house bakeries and offices, and nobody treats that as special. Austrians keep their history in daily use instead of behind glass. Continuity is part of Austrian identity, and in Feldkirch you can walk through it.",
    labelOffset: [-10, 4],
    labelAnchor: "end",
  },
  {
    id: "serfaus",
    name: "Serfaus",
    region: "Tirol, Austria",
    coords: [10.6083, 47.0397],
    photos: ["images/Serfaus.jpeg"],
    description:
      "A weekend on the sunny plateau above the Inn valley, including a ride on the smallest metro in the world: the air-cushioned village U-Bahn that keeps the streets car-free.",
    culture:
      "Serfaus shows an Austrian paradox. The village looks traditional on the surface and runs on clever engineering underneath. A few hundred residents built their own hovercraft metro to keep cars out of the village centre. Tradition survives here because people keep investing in it.",
    labelOffset: [10, 4],
  },
  {
    id: "lochau",
    name: "Lochau",
    region: "Bodensee, Austria",
    coords: [9.7503, 47.5417],
    photos: ["images/Lochau.jpeg", "images/Lochau1.jpeg"],
    description:
      "Quiet afternoons at Lake Constance, where you stand on one shoreline and look out at Germany and Switzerland. Trains, ferries and cyclists cross the borders without anyone giving it a thought.",
    culture:
      "The seminar on European core values covered open borders and freedom of movement. In Lochau I watched them work: three countries share one lake and one daily rhythm. I know border regions from the Netherlands, but the ease of it here surprised me. People live in Austria, work in Switzerland and shop in Germany.",
    labelOffset: [10, 4],
  },
  {
    id: "hohenems",
    name: "Hohenems",
    region: "Vorarlberg, Austria",
    coords: [9.6903, 47.3667],
    photos: ["images/Hohenems.jpeg"],
    description:
      "A small town with a long memory: the Renaissance palace, the old Jewish quarter with its museum, and posters for the Schubertiade music festival all over town.",
    culture:
      "Hohenems shows how Austria handles its difficult history: in the open, with care, in public space. The Jewish quarter remains part of the living town, with the museum in the middle of it. Remembrance and human dignity are values you have to keep practising. Here I saw a town doing that.",
    labelOffset: [-10, 4],
    labelAnchor: "end",
  },
  {
    id: "saas-fee",
    name: "Saas-Fee",
    region: "Valais, Switzerland",
    coords: [7.9281, 46.1078],
    photos: ["images/Saas-fee.jpeg", "images/Saas-fee1.jpeg"],
    cultureHeading: "What it taught me about the Alps",
    description:
      "A weekend across the Swiss border: a car-free glacier village at 1,800 metres, where electric shuttles hum past wooden chalets under the peaks.",
    culture:
      "Switzerland showed me how much Alpine culture crosses borders. The architecture, the food and the mountain discipline felt familiar from Austria, and still the village felt Swiss. Vorarlberg sits between three cultures, and after this trip I understood why locals call themselves Vorarlberger first.",
    labelOffset: [10, 4],
  },
  {
    id: "munich",
    name: "Munich",
    region: "Bavaria, Germany",
    coords: [11.5755, 48.1372],
    photos: ["images/Munich.jpg", "images/Munich1.jpg"],
    cultureHeading: "What Munich taught me about Austria",
    description:
      "A trip to the Bavarian capital: Marienplatz and the Glockenspiel, a long walk through the English Garden, and a beer garden where strangers share tables as a matter of course.",
    culture:
      "After months in Austria, Munich felt familiar and foreign at the same time. The same southern warmth and love of tradition, on a bigger and faster scale. The trip sharpened my question of what counts as specifically Austrian. Many Austrians define themselves through the contrast with Germany.",
    labelOffset: [10, 4],
  },
  {
    id: "amsterdam",
    name: "My Home",
    region: "Amsterdam, the Netherlands",
    coords: [4.9041, 52.3676],
    isHome: true,
    photos: [],
    noPhotosText: "Photo missing. I know what home looks like.",
    cultureHeading: "What Austria sends home with me",
    description:
      "Where the journey started and where it ends. I packed for one semester: one suitcase, two pairs of shoes, no idea what was coming.",
    culture:
      "I come back with new habits: a slower Sunday, a proper greeting for strangers, a warm lunch at a table. Amsterdam looks the same as when I left. I don't, not completely.",
    labelOffset: [10, 4],
  },
  {
    id: "prague",
    name: "Prague",
    region: "Czechia",
    coords: [14.4378, 50.0755],
    photos: ["images/Prague.jpg", "images/Prague1.jpg"],
    cultureHeading: "What it taught me about Europe",
    description:
      "A weekend in Prague: Charles Bridge in the early morning, the astronomical clock, and an old town that came through the twentieth century with few scars.",
    culture:
      "Prague tied the two seminars together for me. The city was a Habsburg capital for centuries, and you can still see that shared history with Austria in the architecture and the coffeehouses. Czechia only returned to democracy in 1989. That made the European core values from class, democracy, freedom and the rule of law, feel recent and concrete here.",
    labelOffset: [10, 4],
  },
];

// Countries we want to render (ISO-3166 numeric codes used by world-atlas)
const COUNTRY_META = {
  "040": { name: "Austria", code: "AT", isHome: true },
  "756": { name: "Switzerland", code: "CH" },
  "276": { name: "Germany", code: "DE" },
  "380": { name: "Italy", code: "IT" },
  "438": { name: "Liechtenstein", code: "LI", skipLabel: true }, // too tiny
  "250": { name: "France", code: "FR" },
  "705": { name: "Slovenia", code: "SI" },
  "203": { name: "Czechia", code: "CZ" },
  "348": { name: "Hungary", code: "HU" },
  "528": { name: "Netherlands", code: "NL", isHomeland: true },
  "056": { name: "Belgium", code: "BE" },
  "442": { name: "Luxembourg", code: "LU", skipLabel: true }, // too tiny
};

// Geographic bounding box (lng/lat) covered at zoom=1 (zoomed all the way out).
// On page load we programmatically zoom in 10× on the Vorarlberg dot cluster.
const BBOX = {
  west: 3.2,  // extended west and north so the Netherlands fits
  east: 17.5,
  north: 53.8,
  south: 45.4,
};

// ---------- Map rendering ----------
const width = 1200;
const height = 800;

// Zoom behavior (created here so other functions can reference it)
const svgSel = d3.select("#map");
const zoomGroup = d3.select("#zoom-group");
let currentZoomK = 1;
let INITIAL_TRANSFORM = d3.zoomIdentity; // overwritten after map renders

const zoomBehavior = d3.zoom()
  .scaleExtent([1, 200])
  .translateExtent([[0, 0], [width, height]])
  .on("start", () => svgSel.classed("is-dragging", true))
  .on("end", () => svgSel.classed("is-dragging", false))
  .on("zoom", (event) => {
    const t = event.transform;
    currentZoomK = t.k;
    zoomGroup.attr("transform", t);

    // Counter-scale so visual weight of pins / labels / strokes
    // stays roughly constant while zooming in.
    d3.selectAll(".country")
      .style("stroke-width", `${1 / t.k}px`);
    d3.selectAll(".country.austria")
      .style("stroke-width", `${1.4 / t.k}px`);
    d3.selectAll(".route")
      .style("stroke-width", `${1.6 / t.k}px`)
      .style("stroke-dasharray", `${9 / t.k} ${7 / t.k}`);
    d3.selectAll(".dot-core").attr("r", 7 / t.k).style("stroke-width", `${2 / t.k}px`);
    d3.selectAll(".dot-pulse").attr("r", 8 / t.k);
    d3.selectAll(".dot-label")
      .style("font-size", `${20 / t.k}px`)
      .attr("x", function () {
        const base = +this.getAttribute("data-base-x");
        return base / t.k;
      })
      .attr("y", function () {
        const base = +this.getAttribute("data-base-y");
        return base / t.k;
      });
    // Country labels: always visible, but shrink as you zoom in so they
    // don't dominate the close-up view. Visual size is clamped to a floor
    // so they remain legible at max zoom.
    d3.selectAll(".country-label")
      .style("font-size", function () {
        const base = +this.getAttribute("data-base-size");
        const visualSize = Math.max(9, base - (t.k - 1) * 1.6);
        return `${visualSize / t.k}px`;
      })
      .style("opacity", 1);
  });

svgSel.call(zoomBehavior);
// Disable double-click zoom so double-tapping a dot doesn't also zoom
svgSel.on("dblclick.zoom", null);

async function loadMap() {
  try {
    const topoData = await d3.json("vendor/countries-50m.json");
    const countries = topojson.feature(topoData, topoData.objects.countries);
    renderMap(countries);
  } catch (err) {
    console.error("Failed to load map data", err);
    showMapError();
  }
}

function renderMap(countries) {
  // Filter to countries we care about
  const wanted = countries.features.filter(
    (f) => COUNTRY_META[f.id] !== undefined
  );

  // Build a polygon covering our bounding box so we can fit the projection
  // to it. The ring must run clockwise (south edge west-to-east last):
  // wound the other way, d3 reads it as the whole sphere minus the box
  // and fits the projection to the entire world.
  const bboxFeature = {
    type: "Polygon",
    coordinates: [[
      [BBOX.west, BBOX.south],
      [BBOX.west, BBOX.north],
      [BBOX.east, BBOX.north],
      [BBOX.east, BBOX.south],
      [BBOX.west, BBOX.south],
    ]],
  };

  const projection = d3.geoMercator().fitExtent(
    [[30, 30], [width - 30, height - 30]],
    bboxFeature
  );
  const pathGen = d3.geoPath(projection);

  // Draw countries
  const countriesGroup = d3.select("#countries");
  countriesGroup.selectAll("path.country")
    .data(wanted)
    .enter()
    .append("path")
    .attr("class", (d) =>
      "country" +
      (COUNTRY_META[d.id].isHome ? " austria" : "") +
      (COUNTRY_META[d.id].isHomeland ? " homeland" : "")
    )
    .attr("d", pathGen);

  // Country labels at each country's geographic centroid
  const labelsGroup = d3.select("#labels");
  wanted.forEach((feature) => {
    const meta = COUNTRY_META[feature.id];
    if (!meta || meta.skipLabel) return;
    const [x, y] = pathGen.centroid(feature);
    if (!isFinite(x) || !isFinite(y)) return;
    labelsGroup
      .append("text")
      .attr("class", "country-label" + (meta.isHome ? " austria" : ""))
      .attr("x", x)
      .attr("y", y)
      .attr("text-anchor", "middle")
      .attr("data-base-size", meta.isHome ? 22 : 18)
      .text(meta.name.toUpperCase());
  });

  // Dashed travel routes from Dornbirn to each destination
  const homePlace = PLACES.find((p) => p.id === "dornbirn");
  const [hx, hy] = projection(homePlace.coords);
  const routesGroup = d3.select("#routes");
  PLACES.filter((p) => p.id !== "dornbirn").forEach((p) => {
    const [px, py] = projection(p.coords);
    const dx = px - hx;
    const dy = py - hy;
    const dist = Math.hypot(dx, dy) || 1;
    // Curve each route a little sideways, like an old atlas
    const off = dist * 0.18;
    const cx = (hx + px) / 2 - (dy / dist) * off;
    const cy = (hy + py) / 2 + (dx / dist) * off;
    routesGroup
      .append("path")
      .attr("class", "route" + (p.isHome ? " home" : ""))
      .attr("d", `M ${hx} ${hy} Q ${cx} ${cy} ${px} ${py}`);
  });
  // Fade the routes in once everything is placed
  requestAnimationFrame(() =>
    routesGroup.selectAll(".route").classed("drawn", true)
  );

  // Draw dots for places
  const dotsGroup = d3.select("#dots");
  const dotSel = dotsGroup.selectAll("g.dot-group")
    .data(PLACES)
    .enter()
    .append("g")
    .attr("class", (d) => "dot-group" + (d.isHome ? " home" : ""))
    .attr("transform", (d) => {
      const [x, y] = projection(d.coords);
      return `translate(${x}, ${y})`;
    })
    .attr("data-id", (d) => d.id)
    .attr("role", "button")
    .attr("tabindex", 0)
    .attr("aria-label", (d) => `Open memory: ${d.name}`);

  dotSel.append("circle").attr("class", "dot-pulse").attr("r", 8);
  dotSel.append("circle").attr("class", "dot-core").attr("r", 7);
  dotSel.append("text")
    .attr("class", "dot-label")
    .attr("x", (d) => (d.labelOffset ? d.labelOffset[0] : 10))
    .attr("y", (d) => (d.labelOffset ? d.labelOffset[1] : 4))
    .attr("data-base-x", (d) => (d.labelOffset ? d.labelOffset[0] : 10))
    .attr("data-base-y", (d) => (d.labelOffset ? d.labelOffset[1] : 4))
    .attr("text-anchor", (d) => d.labelAnchor || "start")
    .text((d) => d.name);

  dotSel.on("click", (event, d) => openPanel(d));
  dotSel.on("keydown", (event, d) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openPanel(d);
    }
  });

  // Open on the whole journey (all pins and routes visible),
  // then glide into the Dornbirn cluster.
  const dornbirn = PLACES.find((p) => p.id === "dornbirn");
  const [dx, dy] = projection(dornbirn.coords);
  const initialScale = 15;
  INITIAL_TRANSFORM = d3.zoomIdentity
    .translate(width / 2 - initialScale * dx, height / 2 - initialScale * dy)
    .scale(initialScale);
  svgSel.call(zoomBehavior.transform, d3.zoomIdentity);
  svgSel
    .transition()
    .delay(2400)
    .duration(2000)
    .call(zoomBehavior.transform, INITIAL_TRANSFORM);
}

function showMapError() {
  const msg = document.createElement("p");
  msg.textContent =
    "The map couldn't load right now. Please check your connection and refresh.";
  msg.style.textAlign = "center";
  msg.style.padding = "40px";
  msg.style.color = "#6b5a43";
  document.getElementById("map-container").appendChild(msg);
}

// ---------- Side panel ----------
const panel = document.getElementById("side-panel");
const panelOverlay = document.getElementById("panel-overlay");
const panelClose = document.getElementById("panel-close");
const panelTitle = document.getElementById("panel-title");
const panelEyebrow = document.getElementById("panel-eyebrow");
const panelGallery = document.getElementById("panel-gallery");
const panelDescription = document.getElementById("panel-description");
const panelCulture = document.getElementById("panel-culture");
const panelCultureHeading = document.getElementById("panel-culture-heading");
let lastFocusedDot = null;

function openPanel(place) {
  document.querySelectorAll(".dot-group.is-active").forEach((el) =>
    el.classList.remove("is-active")
  );
  const activeDot = document.querySelector(`.dot-group[data-id="${place.id}"]`);
  if (activeDot) activeDot.classList.add("is-active");

  panelEyebrow.textContent = place.region;
  panelTitle.textContent = place.name;
  panelDescription.textContent = place.description;
  panelCulture.textContent = place.culture;
  panelCultureHeading.textContent =
    place.cultureHeading || "What I learned about Austrian culture";

  panelGallery.innerHTML = "";
  // Two photos stack full-width; the grid only pays off with three or more
  panelGallery.classList.toggle("multi", place.photos.length > 2);
  if (place.photos.length === 0) {
    const note = document.createElement("p");
    note.className = "panel-no-photos";
    note.textContent =
      place.noPhotosText || "Photos from this trip are still on their way…";
    panelGallery.appendChild(note);
  } else {
    place.photos.forEach((src) => {
      const fig = document.createElement("figure");
      fig.className = "polaroid";
      const img = document.createElement("img");
      img.src = src;
      img.alt = `Photo of ${place.name}`;
      img.loading = "lazy";
      img.addEventListener("click", () => openLightbox(src, place.name));
      fig.appendChild(img);
      panelGallery.appendChild(fig);
    });
  }

  panel.classList.add("is-open");
  panelOverlay.classList.add("is-open");
  panel.setAttribute("aria-hidden", "false");
  panel.querySelector(".panel-scroll").scrollTop = 0;
  lastFocusedDot = document.activeElement;
  panelClose.focus();
}

function closePanel() {
  panel.classList.remove("is-open");
  panelOverlay.classList.remove("is-open");
  panel.setAttribute("aria-hidden", "true");
  document.querySelectorAll(".dot-group.is-active").forEach((el) =>
    el.classList.remove("is-active")
  );
  if (lastFocusedDot && typeof lastFocusedDot.focus === "function") {
    lastFocusedDot.focus();
    lastFocusedDot = null;
  }
}

panelClose.addEventListener("click", closePanel);
panelOverlay.addEventListener("click", closePanel);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closePanel();
    closeLightbox();
  }
});

// ---------- Lightbox ----------
let lightbox = null;
function openLightbox(src, alt) {
  if (!lightbox) {
    lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.innerHTML = '<img alt="" />';
    lightbox.addEventListener("click", closeLightbox);
    document.body.appendChild(lightbox);
  }
  const img = lightbox.querySelector("img");
  img.src = src;
  img.alt = alt;
  lightbox.classList.add("is-open");
}
function closeLightbox() {
  if (lightbox) lightbox.classList.remove("is-open");
}

// ---------- Zoom buttons ----------
document.getElementById("zoom-in").addEventListener("click", () => {
  svgSel.transition().duration(300).call(zoomBehavior.scaleBy, 1.6);
});
document.getElementById("zoom-out").addEventListener("click", () => {
  svgSel.transition().duration(300).call(zoomBehavior.scaleBy, 1 / 1.6);
});
document.getElementById("zoom-reset").addEventListener("click", () => {
  svgSel.transition().duration(500).call(zoomBehavior.transform, INITIAL_TRANSFORM);
});
document.getElementById("zoom-all").addEventListener("click", () => {
  svgSel.transition().duration(700).call(zoomBehavior.transform, d3.zoomIdentity);
});

// ---------- Photo wall ----------
const wallGrid = document.getElementById("photo-wall-grid");
if (wallGrid) {
  const wallPhotos = [];
  PLACES.forEach((p) =>
    p.photos.forEach((src) => wallPhotos.push({ src, label: p.name }))
  );
  wallPhotos.push({ src: "images/Kingsday.jpg", label: "King's Day" });
  wallPhotos.push({ src: "images/River.jpg", label: "The river" });

  wallPhotos.forEach(({ src, label }, i) => {
    const fig = document.createElement("figure");
    fig.className = "wall-photo";
    // Alternate small rotations so the wall looks hand-pinned
    fig.style.setProperty("--rot", `${((i % 5) - 2) * 1.4}deg`);
    const img = document.createElement("img");
    img.src = src;
    img.alt = `Photo of ${label}`;
    img.loading = "lazy";
    img.addEventListener("click", () => openLightbox(src, label));
    const cap = document.createElement("figcaption");
    cap.textContent = label;
    fig.appendChild(img);
    fig.appendChild(cap);
    wallGrid.appendChild(fig);
  });
}

// ---------- Daily-life photos open in the lightbox too ----------
document.querySelectorAll(".daily-photo img").forEach((img) => {
  img.style.cursor = "zoom-in";
  img.addEventListener("click", () => openLightbox(img.src, img.alt));
});

// ---------- Scroll-reveal animations ----------
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

// ---------- Init ----------
loadMap();
