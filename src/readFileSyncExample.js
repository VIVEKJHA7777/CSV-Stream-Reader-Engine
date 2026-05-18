import fs from "fs";

console.time("readFileSync");

const data = fs.readFileSync("../uploads/sample.csv", "utf-8");

console.log(data.length);

console.timeEnd("readFileSync");

const memoryUsage = process.memoryUsage();

console.log(memoryUsage);