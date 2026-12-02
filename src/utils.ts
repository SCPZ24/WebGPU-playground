


export function rand(min?: number, max?: number): number {
    if (min === undefined) {
      min = 0;
      max = 1;
    } else if (max === undefined) {
      max = min;
      min = 0;
    }
    return Math.random() * (max - min) + min;
}