function sendMessage() {
    let name = document.getElementById("name").value;

    if (name == "") {
        document.getElementById("formresult").innerHTML = "Please enter your name.";

    } else {
        document.getElementById(formresult).innerHTML = "Thank You, " + name + "Your message has been recorded.";
        
    }
    }