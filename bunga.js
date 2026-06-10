const bunga = [
  "Mawar",
  "Melati",
  "Anggrek",
  "Tulip",
  "Lavender"
];

console.log("=== DAFTAR BUNGA ===");

bunga.forEach((item, index) => {
  console.log(`${index + 1}. ${item}`);
});