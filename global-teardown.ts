import * as fs from 'fs';
import * as path from 'path';

const DATA_FILE = path.join(__dirname, '.expected-title.json');

async function globalTeardown() {
  if (fs.existsSync(DATA_FILE)) {
    fs.unlinkSync(DATA_FILE);
  }
}

export default globalTeardown;