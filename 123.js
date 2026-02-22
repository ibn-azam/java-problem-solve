function analyzeText(str) {
    if(typeof str === "number" || typeof str === "array" || typeof str === "object"){
        return "Invalid"
    }

    const words = text.split("");

    let longestWord = "";
    for(const word of words){
        if(word.length > longestWord.length){
            longestWord = word;
        }
    }

    const totalChars = text.replace([0]).length;

    return {
        longestWord:longestWord,
        totalCharacters:totalChars
    }
}
const text ="I am a little honest person";
const result = analyzeText(text);
console.log(result);