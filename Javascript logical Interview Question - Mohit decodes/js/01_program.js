/**
 * Count frequency of character 
 */

function countFrequencyOfChar(str) {
  const frequency = {};
  let charIndex = 1;
  for (let char of str) {
    if (frequency[char]) {
      frequency[char] +=charIndex;
    } else {
      frequency[char] = charIndex;
    }
  }

  return frequency;
 } 

 const characterFreq = countFrequencyOfChar('Aaayush'); 
 console.log(characterFreq)
