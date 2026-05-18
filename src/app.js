import { processCSVFile } from "./modules/csv/services/csvProcessingService.js";
import { processCSVPipeline } from "./modules/csv/services/csvPipelineService.js";


const FILE_PATH = './uploads/sample.csv';

//await processCSVFile(FILE_PATH);

await processCSVPipeline(FILE_PATH);