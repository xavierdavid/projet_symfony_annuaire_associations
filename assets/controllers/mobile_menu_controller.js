import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
  static targets = ["button", "menuIcon", "closeIcon"];

  toggle() {
    const isOpen = this.element.classList.toggle("nav-open");

    // Accessibilité
    this.buttonTarget.setAttribute("aria-expanded", String(isOpen));

    // Bascule des icônes via .d-none (dans base.css : display: none !important)
    if (this.hasMenuIconTarget) {
      this.menuIconTarget.classList.toggle("d-none", isOpen);
    }
    if (this.hasCloseIconTarget) {
      this.closeIconTarget.classList.toggle("d-none", !isOpen);
    }
  }
}