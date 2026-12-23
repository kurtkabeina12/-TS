const obj: Record<string, number> = {
  a: 1,
  b: 2
}

function swapKeysAndValues(obj: Record<string, number>): any{
    const swapped: Record<number, string> = {};
    for (const [key, value] of Object.entries(obj)) {
        swapped[value] = key;
    }
    return swapped;
}

const res = swapKeysAndValues(obj);
console.log(res);
/*
{
  1: 'a',
  2: 'b'
}
*/