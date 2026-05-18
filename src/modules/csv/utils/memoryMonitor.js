export function logMemoryUsage() {
  const memoryUsage = process.memoryUsage();

  console.log('\n===== MEMORY USAGE =====');

  for (const key in memoryUsage){
    console.log(`${key}: ${(memoryUsage[key] / 1024 / 1024).toFixed(2)} MB`)
  };

  console.log('================================\n')
}