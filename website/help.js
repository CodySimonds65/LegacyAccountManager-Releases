// Fragment links should open the relevant instructions, including when revisited.
function showInstructions() {
  const section = document.getElementById(location.hash.slice(1));
  if (section instanceof HTMLDetailsElement) {
    section.open = true;
    section.querySelector('summary').focus({ preventScroll: true });
    section.scrollIntoView({ block: 'start' });
  }
}
window.addEventListener('hashchange', showInstructions);
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => {
    if (location.hash === link.hash) showInstructions();
  });
});
showInstructions();
