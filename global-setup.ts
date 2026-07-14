import * as readline from 'readline';
import * as fs from 'fs';
import * as path from 'path';

const DEFAULT_TITLE = 'Fast and reliable end-to-end testing for modern web apps | Playwright';
const DATA_FILE = path.join(__dirname, '.expected-title.json');

async function globalSetup() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const answer: string = await new Promise((resolve) => {
    rl.question(
      `Введите ожидаемый заголовок страницы (Enter — по умолчанию "${DEFAULT_TITLE}"): `,
      resolve
    );
  });

  rl.close();

  const expectedTitle = answer.trim() || DEFAULT_TITLE;

  fs.writeFileSync(DATA_FILE, JSON.stringify({ expectedTitle }));
}

export default globalSetup;