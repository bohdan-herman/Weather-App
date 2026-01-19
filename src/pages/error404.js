import "../styles/main.css";
import { Error404Component } from "../components/error404Component";

export function Error404Page() {
  const container = document.createElement("div");
  container.classList.add("error404__container");

  container.innerHTML = `
    <main></main>
  `;

  container.querySelector("main").append(Error404Component());
  return container;
}
