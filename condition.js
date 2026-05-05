let myForm = document.getElementById("loanForm");
myForm.addEventListener("submit", function(e){
    e.preventDefault();

    let creditScore = document.getElementById("score").value;
    let loanAmount = document.getElementById("amount").value;
    let result = document.getElementById("display");

    if (creditScore === "" || loanAmount === "") {
    result.innerHTML = "You must input required field";
    result.style.color = "red";
  }

    if (creditScore > 10) {
        result.innerHTML = "Cannot borrow, Credit score more than 10.";
        result.style.color = "red";
    }
    else if (creditScore <= 3){
        result.innerHTML = "Not Eligible";
        result.style.color = "red";
    } 
    else if (creditScore <= 7){
        if (loanAmount <= 50000){
            result.innerHTML = "Eligible but CAP at 50,000.";
            result.style.color = "green";
        
    } else {
        result.innerHTML = "Access denied! CAP is at 50,000.";
        result.style.color = "red";
    }
  } 
  else if (creditScore <= 9){
        if (loanAmount <= 10000){
            result.innerHTML = "Eligible but CAP at 10,000.";
            result.style.color = "green";
        
    } else {
        result.innerHTML = "Access denied! CAP is at 10,000.";
        result.style.color = "red";
    }
  } 
  else if (creditScore ==10) {
    result.innerHTML = "Access granted, Eligible to borrow any amount";
    result.style.color = "green";
  }
 
    

    
    
    
        
})
