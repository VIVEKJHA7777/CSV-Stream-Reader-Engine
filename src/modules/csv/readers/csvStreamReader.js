import fs from 'fs';
import csv from 'csv-parser';

import { logger } from '../../../shared/logger/logger.js';
import { processLine } from '../processors/lineProcessor.js';
import { logMemoryUsage } from '../utils/memoryMonitor.js';
import { analyzeChunk } from '../utils/chunkAnalyzer.js';

export async function readCSVStream(filePath){
  return new Promise((resolve,reject) => {
    let processedRows = 0;

    const stream = fs.createReadStream(filePath, {
      //64KB
      highWaterMark: 64*1024
    });

    stream.on('data', (chunk)=> {
      analyzeChunk(chunk);
    });

    stream
      .pipe(csv())
      .on('data',async (row)=> {
        stream.pause();

        try {
          await processLine(row);
          processedRows++;

          if(processedRows % 100 === 0){
            logger.info(`Processed ${processedRows} rows`);
            logMemoryUsage();
          }

          stream.resume();
        } catch(error){
          reject(error);
        }
      })
      .on('end', ()=> {
        logger.info(`Finished processing ${processedRows} rows`);

        resolve();
      })
      .on('error', (error)=> {
        reject(error);
      });
  });
}