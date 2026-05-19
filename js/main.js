function checkPalindromes(words) {

    for (let i = 0; i < words.length; i++) {

        let word = words[i];
        let reversed = word.split("").reverse().join("");

        if (word === reversed) {
            document.write(word + " is a palindrome<br>");
        } else {
            document.write(word + " is not a palindrome<br>");
        }
    }
}

let wordsArray = ["madam", "racecar", "hello", "level", "world"];

checkPalindromes(wordsArray);