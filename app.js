setInterval(function(){
    var dt =new Date();
    var str = dt.getHours() % 12 + ":" + dt.getMinutes();
    dt.getHours() % 12 >0 ? str += " PM" : str += "AM";
    document.querySelector(".timing").textContent = str;
},1000)