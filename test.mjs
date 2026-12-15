import { readFileSync } from 'node:fs';

const html = readFileSync('index.html', 'utf8');

function assert(cond, msg) {
  if (!cond) {
    console.error('FAIL:', msg);
    process.exit(1);
  }
  console.log('PASS:', msg);
}

assert(html.includes('<title>Тест</title>'), 'есть заголовок страницы');
assert(html.includes('function check()'), 'есть функция проверки ответа');
assert(html.includes('name="q"'), 'есть варианты ответа');
assert(html.includes("chosen.value === 'b'"), 'задан правильный ответ');
assert(html.includes('id="result"'), 'есть блок вывода результата');

console.log('Все тесты прошли ✅');
