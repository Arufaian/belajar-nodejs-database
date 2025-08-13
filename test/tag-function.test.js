function tagFunc(array, ...args) {
  console.info(array);
  console.info(args);
}

test("tag function", () => {
  const firstName = "alfian";
  const lastName = "ilyasya";

  tagFunc`halo ${firstName} ${lastName}, selamat sore!`;
});
