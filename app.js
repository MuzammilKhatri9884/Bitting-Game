var showCoins = document.getElementById("coins");
var showUserBid = document.getElementById("show-user-bid");
var showPcBid = document.getElementById("show-computer-bid");
var userBid = document.getElementById("bid-field");
var userAmount = document.getElementById("amount");
var showUserAmount = document.getElementById("user-bid-amount");
var showStatus = document.getElementById("status");

var coins = 1000;

showCoins.innerHTML = coins;

//Clear Form handler...

function clearForm(){
    userBid.value = "";
    userAmount.value = "";
}

//Generate computer bid from 1 to 6

function generatePcBid(){
    var pcBid = Math.ceil(Math.random() * 6);
    return pcBid;
}
function compareValue(uBid,pcBid,userAm){
    console.log("User Bid : ", uBid);
    console.log("PC Bid : ", pcBid);
    console.log("User Amount : ", userAm);

    if(uBid == pcBid){
        coins = coins + Number(userAm);
        showStatus.innerHTML = "congratulations 🎉 You have Won : " + Number(userAm);
    }
    else{
        coins = coins - Number(userAm);
        showStatus.innerHTML = "Bid lost 💔 : " + Number(userAm);
    }

    console.log("Final Coines ", coins );
    showCoins.innerHTML = coins;
}

// Function to playGame

function playGame(){
    if(userBid.value < 1 || userBid.value > 6){
        alert("Bid value is only allow between 1 to 6");
        return;
    }
    if(userAmount.value < 1 || userAmount.value > 500){
        alert("Amount is only allow between 1 to 500");
        return;
    }
    if( userAmount.value > coins){
        alert("Don't try to spend what you don't have! 😂💸🤡");
    }
    
    var fetchpcBidvalue = generatePcBid();
    showUserBid.innerHTML = userBid.value;
    showUserAmount.innerHTML = userAmount.value;
    showPcBid.innerHTML = fetchpcBidvalue;
    compareValue(userBid.value,fetchpcBidvalue,userAmount.value);
    clearForm();
}