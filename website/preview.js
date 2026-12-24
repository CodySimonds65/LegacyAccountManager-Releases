(() => {
  const tour = document.getElementById('tour');
  const dialog = document.getElementById('preview-dialog');
  const home = document.getElementById('preview-home');
  const workspace = tour.querySelector('.workspace');
  const expand = document.getElementById('expand-preview');
  const close = document.getElementById('close-preview');
  const names = ['Rowan','Willow','Hazel','Aspen'];
  const games = [...workspace.querySelectorAll('.game')];
  const tabs = [];
  let active = 0, grid = false, light = false, xp = false;

  function render() {
    const prefix = light ? 'preview/light-' : 'preview/dark-';
    const label = names[active] + ' · ' + (xp ? 'XP Tracker' : 'Quest Helper');
    function panel(part, file, description) {
      const image = workspace.querySelector('.' + part);
      const src = prefix + file + '.png';
      if (image.getAttribute('src') !== src) image.src = src;
      image.alt = description;
    }
    panel('top', 'top', light ? 'Light mode' : 'Dark mode');
    panel('profiles', 'profiles-' + active, names[active] + ' selected');
    panel('layout', grid ? 'grid' : 'tab-' + active, grid ? 'Four-account grid' : 'Account tabs');
    panel('tool', (xp ? 'xp-' : 'quests-') + active, label);
    workspace.dataset.view = grid ? 'grid' : 'tab';
    games.forEach((game, i) => { game.hidden = !grid && i !== active; });
    tabs.forEach(button => { button.hidden = grid; });
    document.getElementById('preview-status').textContent =
      label + (grid ? ' · Grid' : ' · Tabs') + (light ? ' · Light mode' : ' · Dark mode');
  }

  // Hit areas use the coordinates of the 1440 × 900 Windows interface.
  function spot(label, x, y, w, h, action) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'spot';
    button.title = label;
    button.setAttribute('aria-label', label);
    Object.assign(button.style, {left:x/14.4+'%', top:y/9+'%', width:w/14.4+'%', height:h/9+'%'});
    button.onclick = () => { action(); render(); };
    workspace.append(button);
    return button;
  }

  const tabBounds = [[238,90],[336,92],[436,82],[527,86]];
  names.forEach((name, i) => {
    const select = () => { active = i; };
    spot('Select ' + name, 17, 126+i*51, 198, 43, select);
    tabs.push(spot('Switch to ' + name, tabBounds[i][0], 110, tabBounds[i][1], 34, select));
    const game = spot('Open ' + name + ' in tabs', i%2 ? 685 : 243, i<2 ? 153 : 536, 431, 334,
      () => { select(); grid = false; });
    game.classList.add('grid-only');
  });
  spot('Switch between tabs and grid', 822, 64, 119, 34, () => { grid = !grid; });
  spot('Toggle light and dark mode', 1012, 6, 44, 42, () => { light = !light; });
  spot('Show XP Tracker', 1381, 67, 52, 58, () => { xp = true; });
  spot('Show Quest Helper', 1381, 363, 52, 58, () => { xp = false; });
  spot('Expand or close preview', 1328, 5, 98, 42, () => dialog.open ? dialog.close() : expand.click());

  expand.onclick = () => {
    home.style.height = home.offsetHeight + 'px';
    expand.hidden = true;
    close.hidden = false;
    dialog.append(tour);
    dialog.showModal();
    close.focus();
    const scroller = tour.querySelector('.tour-scroll');
    scroller.scrollTo((scroller.scrollWidth - scroller.clientWidth) / 2, 0);
  };
  home.onclick = event => {
    if (workspace.contains(event.target) && !event.target.closest('button') &&
        matchMedia('(max-width:740px)').matches) expand.click();
  };
  close.onclick = () => dialog.close();
  dialog.onclose = () => {
    home.append(tour);
    home.style.height = '';
    close.hidden = true;
    expand.hidden = false;
    expand.focus({preventScroll:true});
  };
  expand.hidden = false;
  render();
})();
