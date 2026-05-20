function Equal() {
    const display = document.getElementById("Display");
    const choices = ["uhh idk 67?", "prolly 9", "is it 5?" , "just use chatgpt bro 🥀", "no","just use yo fingers","u r stoobid"];
    display.value = choices[Math.floor(Math.random() * choices.length)];
}