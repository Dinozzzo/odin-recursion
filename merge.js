function mergeSort(array) {
  if (array.length <= 1) return array;

  const mid = Math.floor(array.length / 2);
  const left = array.slice(0, mid);
  const right = array.slice(mid, array.length);

  const sortedLeft = mergeSort(left);
  const sortedRight = mergeSort(right);
  const sortedArray = [];

  while (sortedLeft.length > 0 && sortedRight.length > 0) {
    if (sortedLeft[0] < sortedRight[0]) {
      sortedArray.push(sortedLeft[0]);
      sortedLeft.shift();
    } else if (sortedRight[0] < sortedLeft[0]) {
      sortedArray.push(sortedRight[0]);
      sortedRight.shift();
    } else if (sortedLeft[0] === sortedRight[0]) {
      sortedArray.push(sortedLeft[0], sortedRight[0]);
      sortedLeft.shift();
      sortedRight.shift();
    }
  }
  sortedArray.push(...sortedLeft, ...sortedRight);
  return sortedArray;
}

console.log(mergeSort([]));
console.log(mergeSort([73]));
console.log(mergeSort([1, 2, 3, 4, 5]));
console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));
console.log(mergeSort([105, 79, 100, 110]));
