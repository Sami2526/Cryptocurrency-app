const bitcoin = document.getElementById("bitcoin");
const ethereum = document.getElementById("ethereum");
const dogecoin = document.getElementById("dogecoin");


const getPrice = async () => {
  const url =   "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,dogecoin&vs_currencies=usd";
  
  const res = await fetch(url);
  const data = await res.json();
      console.log("Updated at:", new Date().toLocaleTimeString());


  console.log(data);

  bitcoin.innerHTML = `$${data.bitcoin.usd}`;
  ethereum.innerHTML = `$${data.ethereum.usd}`;
  dogecoin.innerHTML = `$${data.dogecoin.usd}`;
    setTimeout(getPrice, 10000);

};

getPrice();


