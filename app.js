const id = new URLSearchParams(location.search).get("package");
const packages = {
  a: "Kerala at Your Pace: ₹24,000 package + ₹14,000 travel + ₹2,000 extras = ₹40,000 estimated for two.",
  b: "Kerala Getaway: ₹38,000 for two, with return travel and selected extras included."
};
if (id === "a" || id === "b") {
  const checkout = document.getElementById("checkout-link");
  const summary = document.getElementById("summary");
  if (checkout) checkout.href = "checkout.html?package=" + id;
  if (summary) summary.textContent = packages[id];
}
