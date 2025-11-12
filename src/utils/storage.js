export function loadMobiles() {
  const data = localStorage.getItem("mobiles");
  return data ? JSON.parse(data) : [];
}

export function saveMobiles(mobiles) {
  localStorage.setItem("mobiles", JSON.stringify(mobiles));
}
