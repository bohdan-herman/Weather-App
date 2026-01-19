export function Error404Component() {
  const error404Content = document.createElement("div");
  error404Content.classList.add("error404__container");
  error404Content.innerHTML = `<h1>Error404<h1/>`;
  return error404Content;
}
