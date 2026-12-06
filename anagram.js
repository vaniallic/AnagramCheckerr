function cekAnagram(kata1, kata2) {
  function rapikan(teks) {
    return teks
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "")
      .split("")
      .sort()
      .join("");
  }

  const bersih1 = rapikan(kata1);
  const bersih2 = rapikan(kata2);

  if (bersih1 === "" || bersih2 === "") {
    return false;
  }

  return bersih1 === bersih2;
}