import { Writable } from "stream";

import { insertFeedBatch } from '../repositories/customerRepository.js';

export class BatchProcessorStream extends Writable {
  constructor(batchSize = 100){
    super({
      objectMode: true,
    });

    this.batchSize = batchSize;
    this.batch = [];
  }

  //Called for EACH incoming row.
  async _write(row,encoding,callback){
    try{
      this.batch.push(row);

      if(this.batch.length >=this.batchSize){

        await insertFeedBatch(this.batch);

        console.log(`Inserted batch of ${this.batch.length}`);

        this.batch = [];
      }
      callback();
    } catch(error){
    callback(error);
    }
  }

  //Called when stream ends.
  //flushing remaining batch
  async _final(callback){
    try {
      if(this.batch.length > 0) {
        await insertFeedBatch(this.batch);

        console.log(`Inserted final batch of ${this.batch.length}`);
      }
      callback();
    } catch(error){
      callback(error);
    }
  }
}