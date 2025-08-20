
function convertdata(){

    var dollar = document.getElementById("dollar").value;
    var result = document.getElementById("result");

    result.innerHTML = dollar *50 + "Egyption pound";
    return false;


    if(dollar==""){
        result.innerHTML = "Enter Data";

    }else if (isNaN(dollar)){
        result.innerHTML = "Enter number Not character";

    }else if (dollar<0){
        result.innerHTML = "Enter positive Number";

    }else if (dollar==0){
        result.innerHTML = "Enter Number Rather than zero";
    }

}