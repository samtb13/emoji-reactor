const btns = document.querySelectorAll(".emoji-btn");

function updateCount(btn) {
    const countSpan = btn.querySelector(".count");
    const currCount = Number(countSpan.textContent.split("/")[0]);

    if (currCount < 10) {
        const newCount = currCount + 1;
        countSpan.textContent = `${newCount}/10`;
    }
}

btns.forEach((btn) => {
    btn.addEventListener("click", () => {
        updateCount(btn);
    });
});