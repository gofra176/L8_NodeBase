function normalize(str) {
  return str.replace(/\s+/g, '').toLowerCase();
}

function sortStringsIgnoreSpaces(arr) {
  return [...arr].sort((a, b) => {
    const na = normalize(a);
    const nb = normalize(b);
    return na.localeCompare(nb, 'ru');
  });
}

module.exports = {
  sortStringsIgnoreSpaces,
};

