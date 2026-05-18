import { Transform } from 'stream';

import { transformFeed } from '../transformers/feedTransformer.js';

export class TransformationStream extends Transform {
  constructor(){
    super({
      objectMode: true,
    });
  }

  _transform(row,encoding,callback){
    try{
      const transformedRow = transformFeed(row);

      callback(null,transformedRow);
    }catch(error){
      callback(error);
    }
  }
}