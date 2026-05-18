import { readCSVStream } from '../readers/csvStreamReader.js';

export async function processCSVFile(filePath) {
  console.log('Started CSV Processing...\n');

  await readCSVStream(filePath);

  console.log('\nCSV Processing Completed.');
}