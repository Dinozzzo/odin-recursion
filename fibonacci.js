function fibs(length) {
  const list = [0, 1];
  for (let i = 2; i < length; i++) {
    list.push(list[i - 2] + list[i - 1]);
  }
  return list;
}

console.table(fibs(8));

function fibsRec(length) {
  if (length === 0) return [];
  if (length === 1) return [0];
  if (length === 2) return [0, 1];

  const arr = fibsRec(length - 1);
  const next = arr[arr.length - 1] + arr[arr.length - 2];
  arr.push(next);

  return arr;
}

console.table(fibsRec(10));
