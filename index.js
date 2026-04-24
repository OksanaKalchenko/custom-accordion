const blockItems = document.querySelectorAll(".block__item");

blockItems.forEach(function (item) {
  const blockText = item.querySelector(".block__text");

  item.addEventListener("click", () => {
    blockText.classList.toggle("block__text_visible");
    item.classList.toggle("is_open");
  });
});
