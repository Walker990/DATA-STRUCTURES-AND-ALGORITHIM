function validatePassword(password) {
    // Rule 1: At least 8 characters long
    if (password.length < 8) {
      return { valid: false, message: "Password must be at least 8 characters long." };
    }
  
    // Rule 2: Must contain at least one uppercase letter
    if (!/[A-Z]/.test(password)) {
      return { valid: false, message: "Password must contain at least one uppercase letter." };
    }
  
    // Rule 3: Must contain at least one lowercase letter
    if (!/[a-z]/.test(password)) {
      return { valid: false, message: "Password must contain at least one lowercase letter." };
    }
  
    // Rule 4: Must contain at least one digit
    if (!/[0-9]/.test(password)) {
      return { valid: false, message: "Password must contain at least one number." };
    }
  
    return { valid: true, message: "Password is strong." };
  }
  
  // Example usage:
  console.log(validatePassword("Secure123")); 
  console.log(validatePassword("weakpass"));   


// Answer 3 section b

function isPalindrome(word) {
  // Convert to lowercase to make it case-insensitive
  word = word.toLowerCase();

  // Reverse the word and compare
  let reversed = word.split("").reverse().join("");
  return word === reversed;
}

// Example usage:
console.log(isPalindrome("madam"));  
console.log(isPalindrome("Level"));   
console.log(isPalindrome("hello"));   



