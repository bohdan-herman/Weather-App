import "../styles/main.css";
import { searchForm } from "../components/searchForm.js";
import { Header } from "../components/header.js";

export function HomePage() {
  const page = document.createElement("div");
  page.classList.add("home__container");

  page.innerHTML = `
    <header></header>
    <main></main>
  `;
  const header = Header();
  const form = searchForm();

  page.querySelector("main").append(form);
  page.querySelector("header").append(header);

  return page;
}
