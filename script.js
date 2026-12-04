const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const products = [...document.querySelectorAll(".product-card")];
const noResults = document.getElementById("noResults");

function filterProducts() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  products.forEach((product) => {
    const matches = product.dataset.name.toLowerCase().includes(query);
    product.hidden = !matches;
    if (matches) visibleCount++;
  });

  noResults.hidden = visibleCount !== 0;
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  filterProducts();
});
searchInput.addEventListener("input", filterProducts);
let dark = document.getElementById(#dark)
dark.addEventListener{("click") , function()}
if (document.body.classlist.contains(dark-theme)) {
  document.body.classlist.remove(dark)
} else {
  document.body.classlist.add(dark-theme)
}