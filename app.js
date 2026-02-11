(function () {
  const form = document.getElementById("search-form");
  const sourceButtons = document.querySelectorAll(".source-card[data-site]");

  function getFormData() {
    const location = (document.getElementById("location")?.value || "").trim();
    const beds = document.getElementById("beds")?.value || "";
    const baths = document.getElementById("baths")?.value || "";
    const minPrice = document.getElementById("min-price")?.value || "";
    const maxPrice = document.getElementById("max-price")?.value || "";
    const type = document.getElementById("type")?.value || "";
    return { location, beds, baths, minPrice, maxPrice, type };
  }

  function encodeLocation(loc) {
    return encodeURIComponent(loc.replace(/\s+/g, "-").toLowerCase());
  }

  function buildUrls(params) {
    const loc = params.location || "United-States";
    const encoded = encodeLocation(loc);

    return {
      zillow: "https://www.zillow.com/homes/for_sale/" + encoded + "_rb/",
      redfin: "https://www.redfin.com/search#/search?location=" + encoded,
      realtor:
        "https://www.realtor.com/realestateandhomes-search/" +
        encoded +
        (params.beds ? "/beds-" + params.beds : "") +
        (params.baths ? "/baths-" + params.baths : "") +
        "/",
      trulia: "https://www.trulia.com/" + encoded + "/",
    };
  }

  function updateSourceLinks(urls) {
    sourceButtons.forEach((el) => {
      const site = el.getAttribute("data-site");
      if (urls[site]) el.setAttribute("href", urls[site]);
    });
  }

  form?.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = getFormData();
    if (!data.location) {
      document.getElementById("location")?.focus();
      return;
    }
    const urls = buildUrls(data);
    updateSourceLinks(urls);
    window.open(urls.zillow, "_blank", "noopener");
    window.open(urls.redfin, "_blank", "noopener");
    window.open(urls.realtor, "_blank", "noopener");
    window.open(urls.trulia, "_blank", "noopener");
  });

  // Update source card links when location or filters change
  function refreshLinks() {
    const data = getFormData();
    updateSourceLinks(
      buildUrls({
        location: data.location || "United States",
        beds: data.beds,
        baths: data.baths,
        minPrice: data.minPrice,
        maxPrice: data.maxPrice,
        type: data.type,
      })
    );
  }

  ["location", "beds", "baths", "min-price", "max-price", "type"].forEach(function (id) {
    document.getElementById(id)?.addEventListener("input", refreshLinks);
    document.getElementById(id)?.addEventListener("change", refreshLinks);
  });

  refreshLinks();
})();
