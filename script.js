const kolomKata1 = document.getElementById("kata1");
const kolomKata2 = document.getElementById("kata2");
const tombol = document.getElementById("tombol");
const hasil = document.getElementById("hasil");

tombol.addEventListener("click", function () {
  const kata1 = kolomKata1.value.trim();
  const kata2 = kolomKata2.value.trim();

  if (kata1 === "" || kata2 === "") {
    hasil.textContent = "Isi kedua kata!";
    hasil.className = "salah";
    return;
  }

  if (cekAnagram(kata1, kata2)) {
    hasil.textContent = "Ini anagram!";
    hasil.className = "benar";
  } else {
    hasil.textContent = "Bukan anagram.";
    hasil.className = "salah";
  }
});