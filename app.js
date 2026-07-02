let usd = document.getElementById("usd")
let uzs = document.getElementById("uzs")
let data = []

async function getCurrency(){
    try{
        let response = await fetch ("https://cbu.uz/ru/arkhiv-kursov-valyut/json/")
        data = await response.json()
        console.log(data);

        let valyuta = data.find((item)=> item.Ccy === "USD").Rate
        console.log(valyuta);

        usd.addEventListener("input",()=>{
            uzs.value = usd.value * valyuta + "so'm"
        })
        
    }
    catch(error){
     console.error("Xatolik",error);
    }
}
getCurrency()