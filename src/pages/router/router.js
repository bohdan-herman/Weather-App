import { HomePage } from "../home.js";
import { Error404Page } from "../error404.js";
import { changeLanguage } from "../../services/changeLanguage.js";

export class Router {
  routes = {
    "/": HomePage,
  };

  lang = localStorage.getItem("language") || "en";

  router() {
    const path = window.location.pathname;
    const page = this.routes[path] || Error404Page;

    const app = document.getElementById("app");
    app.innerHTML = "";
    app.append(page());

    changeLanguage(this.lang, false);
  }

  hrefClick() {
    document.addEventListener("click", (e) => {
      const link = e.target.closest("[data-link]");
      if (!link) return;
      e.preventDefault();
      history.pushState(null, "", link.href);
      this.router();
    });
  }

  popState() {
    window.addEventListener("popstate", () => this.router());
  }

  bindEvents() {
    this.hrefClick();
    this.popState();
  }

  constructor() {
    this.bindEvents();
    this.router();
  }
}
