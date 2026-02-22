//Problem-01: New Price for Eid Sale
function newPrice(currentPrice, discount) {
    if(typeof currentPrice !== "number" || typeof discount !== "number"){
        return "Invalid";
    }
    const discountAmount = (currentPrice * discount) / 100;
    const finalPrice = currentPrice - discountAmount;
    return finalPrice.toFixed(3);
}

//Problem-02: OTP Validation for Zapshift
function validOtp(otp) {
    if(typeof otp !== "string"){
        return "Invalid";
    }
    if(otp.startsWith("ph-") && otp.length === 8){
        return true;
    }
    else{
        return false;
    }
}

//Problem-03: BCS Final Score Calculator

function finalScore(omr) {
    const totalMark = omr.right + omr.wrong + omr.skip;
        if(totalMark === 100){
            const right = omr.right * 1;
            const wrong = omr.wrong * 0.5;
            const skip = omr.skip * 0;
            const subtract = right - wrong;
            return Math.round(subtract);
        }
        else{
            return "Invalid";
        }
        
    }

    
   

 

//Problem-04: Upcoming Gono Vote
function gonoVote(array) {
    
   if(Array.isArray(array)){
    
   
   
    let haVote = 0;
    let naVote = 0;
    
    const voteFiltering = array.filter((item)=> {
        if(item === "ha") { 
            haVote ++
        } else { 
            naVote++
            
        }
    })
    
    console.log(haVote, naVote)

    if (haVote > naVote) {
      return true;
    } else if (haVote == naVote) {
        return "equal";
    } else {
      return false;
    }
}else{
    return "Invalid";
}
}


//Problem-05: Text Analyzer for an AI Company
function analyzeText(str) {
    if(typeof str === "number" || typeof str === "array" || typeof str === "object"){
        return "Invalid"
    }

    const words = text.split();

    let longestWord = [0];
    for(const word of words){
        if(word.length > longestWord.length){
            longestWord = word;
        }
    }

    const totalChars = text.replace([0],"").length;

    return {
        longestWord:longestWord,
        totalCharacters:totalChars
    }
}

