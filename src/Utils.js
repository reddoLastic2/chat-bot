function randomId(idLen) {
  let ID = "";
  const ran = [];
  const chars = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
  ];

  function ranLoop(rounds) {
    if (idLen === rounds) {
      for (let i = 0; i < rounds; i++) {
        ran.push(chars[Math.floor(Math.random() * chars.length)]);
      }
    }
  }

  function ranId(array) {
    array.forEach((char) => {
      ID += char;
    });
  }

  ranLoop(idLen);

  ranId(ran);

  if (ID !== ID) {
    !ranId(ran);
  }

  console.log(ID);
  return ID;
}

export { randomId };
