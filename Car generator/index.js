let carData = [
    {name: "Toyota GR Corolla", img: "assets/corollagr.jpg"},
    {name: "Honda Civic Type R", img: "assets/civictr.jpg"},
    {name: "Ford Mustang", img: "assets/mustang.jpg"},
    {name: "Chevrolet Silverado", img: "assets/silverado.png"},
    {name: "Tesla Model 3", img: "assets/model3.jpg"},
    {name: "BMW M3", img: "assets/m3.jpg"},
    {name: "Audi A4", img: "assets/a4.jpg"},
    {name: "Mercedes-Benz C-Class", img: "assets/cclass.jpg"},
    {name: "Hyundai Tucson", img: "assets/tucson.jpg"},
    {name: "Mazda CX-5", img: "assets/cx5.jpg"},
    {name: "Porsche 911 GT3", img: "assets/911gt3.jpg"},
    {name: "Lamborghini Huracan", img: "assets/huracan.jpeg"},
    {name: "Ferrari F8 Tributo", img: "assets/f8.jpg"},
    {name: "Nissan GT-R(R35)", img: "assets/gtr.jpg"},
    {name: "Subaru WRX STI", img: "assets/wrx.jpg"},
    {name: "Volkswagen Golf GTI", img: "assets/gti.jpg"},
    {name: "Toyota Supra(MK5)", img: "assets/supra.png"},
    {name: "Lexus LFA", img: "assets/lfa.jpeg"},
    {name: "Alfa Romeo Giulia", img: "assets/giulia.jpeg"},
    {name: "Maserati GranTurismo", img: "assets/granturismo.jpeg"},
    {name: "Aston Martin Vantage", img: "assets/vantage.jpg"},
    {name: "McLaren 720S", img: "assets/720s.jpeg"},
    {name: "Bugatti Chiron", img: "assets/chiron.jpg"},
    {name: "Koenigsegg Jesko", img: "assets/jesko.jpg"},
    {name: "Pagani Huayra", img: "assets/huayra.jpg"},
    {name: "Chevrolet Corvette Z06", img: "assets/corvette.jpeg"},
    {name: "Dodge Charger SRT", img: "assets/charger.jpg"},
    {name: "Ford GT", img: "assets/fordgt.jpg"},
    {name: "Jeep Wrangler", img: "assets/wrangler.jpg"},
    {name: "Land Rover Defender", img: "assets/defender.jpg"},
    {name: "Volvo XC90", img: "assets/xc90.png"},
    {name: "Kia Stinger", img: "assets/stinger.jpg"},
    {name: "Genesis G70", img: "assets/g70.jpg"},
    {name: "Mini Cooper S", img: "assets/mini.jpg"},
    {name: "Fiat 500", img: "assets/fiat500.jpg"},
    {name: "Renault Megane RS", img: "assets/megane.jpg"},
    {name: "Peugeot 308", img: "assets/peugeot308.jpg"},
    {name: "Skoda Octavia", img: "assets/octavia.jpg"},
    {name: "Seat Leon", img: "assets/leon.jpg"},
    {name: "Toyota Land Cruiser", img: "assets/landcruiser.jpg"},
    {name: "Mitsubishi Lancer Evolution X", img: "assets/evo.jpg"},
    {name: "Acura NSX", img: "assets/nsx.jpg"},
    {name: "Infiniti Q60", img: "assets/q60.jpg"},
    {name: "Lincoln Navigator", img: "assets/navigator.jpg"},
    {name: "Cadillac Escalade", img: "assets/escalade.jpeg"},
    {name: "Buick Regal", img: "assets/regal.jpg"},
    {name: "GMC Sierra", img: "assets/sierra.jpg"},
    {name: "Ram 1500", img: "assets/ram1500.jpg"},
    {name: "Chrysler 300", img: "assets/chrysler300.jpg"},
    {name: "Rolls-Royce Phantom", img: "assets/phantom.jpg"}
];

const targetText = document.getElementById("carName")
const targetImage = document.getElementById("carImage")
const targetButton = document.getElementById("btn")

function getRandomCar(arr) {
    const randomIndex = Math.floor(Math.random() * arr.length);
    return arr[randomIndex];
}

targetButton.onclick = function randomizeCar() {
    const randomCar = getRandomCar(carData)
    targetText.textContent = randomCar.name
    targetImage.src = randomCar.img
}