export class FooterComponent {
  private container: HTMLElement;

  constructor(container: HTMLElement) {
    this.container = container;
    this.render();
  }

  private render() {
    this.container.innerHTML = `
      <footer class="app-footer">
        <p>
          Game data and sprite assets sourced from the
          <a href="https://necromerger.wiki.gg/" target="_blank" rel="noopener noreferrer">NecroMerger Wiki</a>
          and its contributors (converted to WebP; app icons resized/composited from wiki sprites), licensed under
          <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>.
        </p>
        <p class="footer-disclaimer">
          NecroMerger and its artwork are &copy; Grumpy Rhino Games. Unofficial fan tool, not affiliated with or endorsed by Grumpy Rhino Games or the NecroMerger Wiki.
        </p>
      </footer>
    `;
  }
}
