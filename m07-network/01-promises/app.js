const output = document.querySelector('#output');
const statusLine = document.querySelector('#status');
const queuesButton = document.querySelector('#run-queues');
const chainButton = document.querySelector('#run-chain');
const buttons = [queuesButton, chainButton];

function show(message) {
  console.log(message);
  const item = document.createElement('li');
  item.textContent = message;
  output.append(item);
}

function startRun(label) {
  output.replaceChildren();
  statusLine.textContent = `Выполняется: ${label}.`;
  for (const button of buttons) button.disabled = true;
}

function finishRun() {
  statusLine.textContent = 'Готово. Сравни вывод с предсказанием.';
  for (const button of buttons) button.disabled = false;
}

function runQueues() {
  startRun('очереди');
  show('A: старт');

  setTimeout(() => {
    show('T: таймер');
    finishRun();
  }, 0);

  Promise.resolve(3)
    .then(value => {
      show(`B: первый then — ${value}`);
      return value + 1;
    })
    .then(value => {
      show(`D: второй then — ${value}`);
    });

  async function resume() {
    show('C: до await');
    const value = await Promise.resolve(7);
    show(`E: после await — ${value}`);
  }

  resume();
  show('F: конец синхронного кода');
}

function runChain() {
  startRun('цепочка с ошибкой');
  show('A: старт');

  Promise.resolve(2)
    .then(value => {
      show(`B: первый then — ${value}`);
      throw new Error('учебная ошибка');
    })
    .then(value => {
      show(`C: второй then — ${value}`);
    })
    .catch(error => {
      show(`D: catch — ${error.message}`);
      return 10;
    })
    .finally(() => {
      show('E: finally');
    })
    .then(value => {
      show(`F: then после catch — ${value}`);
      finishRun();
    });

  show('G: конец синхронного кода');
}

queuesButton.addEventListener('click', runQueues);
chainButton.addEventListener('click', runChain);
