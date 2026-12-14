// solution.ts
export function chunkedSum(numbers: number[], chunkSize: number): Promise<number> {
  return new Promise((resolve) => {
    let total = 0;
    let index = 0;

    function processChunk(): void {
      const end = Math.min(index + chunkSize, numbers.length);
      for (; index < end; index++) {
        total += numbers[index];
      }

      if (index < numbers.length) {
        setImmediate(processChunk);
      } else {
        resolve(total);
      }
    }

    processChunk();
  });
}
