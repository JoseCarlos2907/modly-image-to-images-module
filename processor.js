module.exports = async function (input) {
  if (Array.isArray(input)) {
    return input;
  }
  return [input];
};