function sortStringsSync(strings, { caseInsensitive = false, byLength = false, descending = false } = {}) {
  if (!Array.isArray(strings)) {
    throw new TypeError("Аргумент strings должен быть массивом строк");
  }
  const arr = [...strings]; 

  const comparator = (a, b) => {
    const A = caseInsensitive ? a.toLowerCase() : a;
    const B = caseInsensitive ? b.toLowerCase() : b;

    let result;
    if (byLength) {
      result = A.length - B.length;
    } else {
      result = A.localeCompare(B);
    }
    return descending ? -result : result;
  };

  return arr.sort(comparator);
}
async function sortStrings(strings, options = {}) {
  await new Promise(resolve => setImmediate(resolve));
  return sortStringsSync(strings, options);
}

module.exports = { sortStringsSync,sortStrings };