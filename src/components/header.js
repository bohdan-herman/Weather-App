import { switchThemeButtons } from "./themeSwitcher";
import { languageButtons } from "./languageSwitcher";
import { menuContainer, menuLogic } from "./menuButton";

export function Header() {
  const headerContent = document.createElement("div");
  headerContent.classList.add("header__container");

  const buttonsContainer = document.createElement("div");
  buttonsContainer.classList.add("buttons__container");

  const menuContent = menuContainer();

  const themeSwitcher = switchThemeButtons();
  const langSwitcher = languageButtons();

  buttonsContainer.append(themeSwitcher, langSwitcher);
  headerContent.append(buttonsContainer);
  headerContent.append(menuContent);

  menuLogic(headerContent, menuContent, buttonsContainer);

  return headerContent;
}
