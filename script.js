function placeOrder() {
    let rainbowQty = parseInt(document.getElementById("rainbow").value) || 0;
    let chocolateQty = parseInt(document.getElementById("chocolate").value) || 0;
    let redVelvetQty = parseInt(document.getElementById("redvelvet").value) || 0;
    let blackForestQty = parseInt(document.getElementById("blackforest").value) || 0;

    let total = (rainbowQty * 300) + (chocolateQty * 200) + 
                (redVelvetQty * 250) + (blackForestQty * 350);

    document.getElementById("total").innerHTML = `Total Price: Rs. ${total}`;
}
