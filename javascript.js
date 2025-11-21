let form = document.getElementById("form");
let input = document.getElementById("str");
let note = document.getElementById("note");

function countvowel(str) {
    let vovels = 0;
    let show = "";

    for (let i = 0; i < str.length; i++) {
        let ch = str[i].toLowerCase();

        if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') {
            show += "<span class='vowel'>" + str[i] + "</span>";
            vovels++;
        } else {
            show += "<span class='non-vowel'>" + str[i] + "</span>";
        }
    }

    note.innerHTML = "Vowels Found: " + vovels + "<br><br>" + show;
}

form.addEventListener("submit", function(e) {
    e.preventDefault();
    countvowel(input.value);
});
