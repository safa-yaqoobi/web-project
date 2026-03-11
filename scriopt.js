
const prices = {
  "Pakistan":150,
  "India":200,
  "Saudi Arabia":300,
  "Turkey":250,
  "Iran":180
};

const countrySelect = document.getElementById("country");
const priceText = document.getElementById("priceText");
const passengerBox = document.getElementById("passengerInfo");
const paymentBox = document.getElementById("paymentInfo");
const form = document.getElementById("bookingForm");

const fullName = document.getElementById("fullName");
const passport = document.getElementById("passportNumber");
const email = document.getElementById("email"); 
const passengerInputs = passengerBox.querySelectorAll("input,select");

const cardNumber = document.getElementById("cardNumber");
const cvv = document.getElementById("cvv");
const expiryMonth = document.getElementById("expiryMonth");
const expiryYear = document.getElementById("expiryYear");


countrySelect.addEventListener("change", function(){
  const selectedCountry = this.options[this.selectedIndex].text;
  const price = prices[selectedCountry];

  
  priceText.textContent = price ? `Ticket Price: $${price}` : "";


  passengerBox.style.pointerEvents = "auto";
  passengerBox.style.opacity = "1";
  passengerInputs.forEach(el => el.disabled = false);

  
  paymentBox.style.pointerEvents = "none";
  paymentBox.style.opacity = "0.5";
  paymentBox.querySelectorAll("input,select").forEach(el => el.disabled = true);
});


passengerInputs.forEach(input => {
  input.addEventListener("input", () => {
    let filled = true;
    passengerInputs.forEach(i => {
      if(i.value === "") filled = false;
    });

    if(filled){
      paymentBox.style.pointerEvents = "auto";
      paymentBox.style.opacity = "1";
      paymentBox.querySelectorAll("input,select").forEach(el => el.disabled = false);
    }
  });
});


form.addEventListener("submit", function(e){
  e.preventDefault();

  const selectedCountry = countrySelect.options[countrySelect.selectedIndex].text;
  const finalPrice = prices[selectedCountry];

  
  if(!countrySelect.value)
    return alert(" Please select a country");

  if(!fullName.value || !passport.value || !email.value)
    return alert("Please fill passenger information including email");

  
  if(!cardNumber.value || cardNumber.value.replace(/\s/g,"").length !== 16)
    return alert(" Card number must be 16 digits");

  if(!cvv.value || cvv.value.length !== 3)
    return alert(" CVV must be 3 digits");

  
  const thankYouPage = `
<html>
<head>
<title>Booking Confirmed</title>
<style>
body{
  font-family:Arial;
  background:#f5f7fa;
  display:flex;
  justify-content:center;
  align-items:center;
  height:100vh;
}
.box{
  background:white;
  padding:40px;
  border-radius:12px;
  text-align:center;
  box-shadow:0 10px 25px rgba(0,0,0,0.1);
}
h2{
  color:#0d6efd;
}
</style>
</head>
<body>
<div class="box">
<h2>✅ Thank You!</h2>
<p>Your ticket to <b>${selectedCountry}</b></p>
<p><b>Price:</b> $${finalPrice}</p>
<p>Passenger: ${fullName.value}</p>
<p>Passport: ${passport.value}</p>
<p>Email: ${email.value}</p> <!-- show email -->
<p>✈️ Moon Airline wishes you a safe flight!</p>
<p>🎫 Your ticket has been sent to your email. Have a nice trip!</p>
</div>
</body>
</html>
`;

  const newWindow = window.open();
  newWindow.document.write(thankYouPage);
});