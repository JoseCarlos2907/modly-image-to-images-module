export default async function process(inputs) {
  const images = [];
  for (const key of ["front", "back", "left", "right"]) {
    if (inputs && inputs[key] != null) {
      images.push(inputs[key]);
    }
  }
  return { images };
}