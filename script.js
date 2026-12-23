// Three illustrative outcomes. The live matcher runs in CampusFix.
const examples = [
  ['Likely duplicate', 'The wording differs, but the equipment and location match. Ask the reporter to confirm.'],
  ['Check the position', 'Left depends on where you stand. Ask whether both people mean the same fan.'],
  ['Separate repair', 'The desk is a different item in the same room. Keep its repair separate.']
];
const buttons = document.querySelectorAll('.switch button');
buttons.forEach((button, index) => button.addEventListener('click', () => {
  document.querySelector('.plan').dataset.choice = index;
  buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelector('.result strong').textContent = examples[index][0];
  document.querySelector('.result p').textContent = examples[index][1];
}));
