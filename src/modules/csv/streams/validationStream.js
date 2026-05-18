import { Transform } from 'stream';
import fs from "fs";
import path from "path";
import { csvRowSchema } from '../validators/csvRowValidator.js';

const invalidRowsLogPath = path.resolve('src/modules/csv/dead-letter/invalidRows.log');
const invalidRowsDir = path.dirname(invalidRowsLogPath);

if (!fs.existsSync(invalidRowsDir)) {
  fs.mkdirSync(invalidRowsDir, { recursive: true });
}

export class ValidationStream extends Transform {
  constructor(){
    super({
      objectMode: true,
    });
    this.invalidRows = 0;
  }

  _transform(row,encoding,callback){
    try {
      const validatedRow = csvRowSchema.parse(row);

      callback(null,validatedRow);
    } catch(error){
      this.invalidRows++;

      fs.appendFileSync(invalidRowsLogPath, JSON.stringify({
        row,
        error: error.errors
      }) + '\n');

      console.log(error);
      callback();
    }
  }
}