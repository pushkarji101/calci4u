type CalculatorMode = 'basic' | 'pay';

const ROUTES: Record<CalculatorMode, string> = {
  basic: '/hour-calculator/',
  pay: '/work-hours-calculator/'
};

const META: Record<CalculatorMode, { title: string; description: string }> = {
  basic: {
    title: 'Hour Calculator – Calculate Hours Between Two Times | Calci4U',
    description: 'Calculate hours between two times, subtract breaks, and get net working hours in hours, minutes, and decimal format. Free, private, and overnight-shift ready.'
  },
  pay: {
    title: 'Work Hours Calculator – Employee Hours & Pay Calculator | Calci4U',
    description: 'Calculate employee work hours, paid or unpaid breaks, overtime, and estimated hourly pay. Free time card calculator with total payable hours and wage breakdown.'
  }
};

function modeFromPath(pathname: string): CalculatorMode {
  return pathname.startsWith('/work-hours-calculator') ? 'pay' : pathname.startsWith('/hour-calculator') ? 'basic' : 'basic';
}

function setMetaContent(selector: string, attribute: string, value: string): void {
  const element = document.querySelector(selector);
  if (element) element.setAttribute(attribute, value);
}

function applyMeta(mode: CalculatorMode): void {
  const meta = META[mode];
  const canonical = `https://calci4u.com${ROUTES[mode]}`;

  document.title = meta.title;
  setMetaContent('meta[name="title"]', 'content', meta.title);
  setMetaContent('meta[name="description"]', 'content', meta.description);
  setMetaContent('meta[property="og:title"]', 'content', meta.title);
  setMetaContent('meta[property="og:description"]', 'content', meta.description);
  setMetaContent('meta[property="og:url"]', 'content', canonical);
  setMetaContent('meta[name="twitter:title"]', 'content', meta.title);
  setMetaContent('meta[name="twitter:description"]', 'content', meta.description);
  setMetaContent('meta[name="twitter:url"]', 'content', canonical);
  setMetaContent('link[rel="canonical"]', 'href', canonical);
}

export function initHoursCalculatorRouter(): void {
  const cards = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-calculator-choice]'));
  const panels = Array.from(document.querySelectorAll<HTMLElement>('[data-calculator-panel]'));
  const status = document.getElementById('calculator-mode-status');

  if (cards.length === 0 || panels.length === 0) return;

  let currentMode = modeFromPath(window.location.pathname);
  let requestToken = 0;

  function setActiveChoice(mode: CalculatorMode): void {
    cards.forEach((card) => {
      if (card.dataset.calculatorChoice === mode) {
        card.setAttribute('aria-current', 'page');
      } else {
        card.removeAttribute('aria-current');
      }
    });
  }

  function showPanel(mode: CalculatorMode): void {
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.calculatorPanel !== mode;
    });

    if (status) {
      status.textContent = mode === 'basic'
        ? 'Showing Hour Calculator.'
        : 'Showing Hours & Pay Calculator.';
    }
  }

  function applyMode(mode: CalculatorMode): void {
    setActiveChoice(mode);
    showPanel(mode);
    applyMeta(mode);
  }

  async function loadMode(mode: CalculatorMode, token: number): Promise<void> {
    const response = await fetch(ROUTES[mode], {
      credentials: 'same-origin',
      headers: { Accept: 'text/html' }
    });

    if (!response.ok) throw new Error(`Unable to load ${ROUTES[mode]}`);

    const html = await response.text();
    if (token !== requestToken) return;

    const nextDocument = new DOMParser().parseFromString(html, 'text/html');
    const nextHeader = nextDocument.getElementById('hours-route-header');
    const nextContent = nextDocument.getElementById('hours-route-content');
    const currentHeader = document.getElementById('hours-route-header');
    const currentContent = document.getElementById('hours-route-content');

    if (!nextHeader || !nextContent || !currentHeader || !currentContent) {
      throw new Error('Calculator route content is missing.');
    }

    currentHeader.replaceWith(document.importNode(nextHeader, true));
    currentContent.replaceWith(document.importNode(nextContent, true));
  }

  async function switchMode(mode: CalculatorMode, pushHistory: boolean): Promise<void> {
    if (pushHistory && window.location.pathname !== ROUTES[mode]) {
      window.history.pushState({ calculatorMode: mode }, '', ROUTES[mode]);
    }

    if (mode === currentMode) {
      applyMode(mode);
      return;
    }

    const token = ++requestToken;

    try {
      await loadMode(mode, token);
      if (token !== requestToken) return;
      currentMode = mode;
      applyMode(mode);
    } catch {
      if (token === requestToken) {
        window.location.assign(ROUTES[mode]);
      }
    }
  }

  cards.forEach((card) => {
    card.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;

      const mode = card.dataset.calculatorChoice as CalculatorMode | undefined;
      if (!mode) return;

      event.preventDefault();
      void switchMode(mode, true);
    });
  });

  window.addEventListener('popstate', () => {
    const mode = modeFromPath(window.location.pathname);
    void switchMode(mode, false);
  });

  applyMode(currentMode);
}