import fs, { read } from 'fs';
import csv from 'csv-parser';
import { pipeline } from 'stream/promises';

import { ValidationStream } from '../streams/validationStream.js';
import { TransformationStream } from '../streams/transformationStream.js';
import { BatchProcessorStream } from '../streams/batchProcessorStream.js';

export async function processCSVPipeline(filePath){
  const readStream = fs.createReadStream(filePath);

  const csvParser = csv();

  const validationStream = new ValidationStream();

  const transformationStream = new TransformationStream();

  const batchProcessorStream = new BatchProcessorStream(100);

  await pipeline(
    readStream,
    csvParser,
    validationStream,
    transformationStream,
    batchProcessorStream
  );

  console.log('CSV Pipleine Processing Completed');
}