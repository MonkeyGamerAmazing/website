let bikeData = [
    {name: "Yamaha R3", img: "assets/r3.jpg"},
    {name: "Honda CBR250RR", img: "assets/cbr250rr.jpg"},
    {name: "Kawasaki Ninja 400", img: "assets/ninja400.jpg"},
    {name: "Yamaha R15", img: "assets/r15.jpg"},
    {name: "Honda CBR600RR", img: "assets/cbr600rr.jpg"},
    {name: "Kawasaki Ninja ZX-10R", img: "assets/zx10r.jpg"},
    {name: "Suzuki GSX-R1000", img: "assets/gsxr1000.jpg"},
    {name: "Yamaha YZF-R1", img: "assets/r1.jpg"},
    {name: "Ducati Panigale V4", img: "assets/panigalev4.jpeg"},
    {name: "BMW S1000RR", img: "assets/s1000rr.jpg"}
];
const targetButton = document.getElementById("btn");
const bikeName = document.getElementById("bikeName");
const bikeImage = document.getElementById("bikeImage");

function randomizeBike() {
    let randomIndex = Math.floor(Math.random() * bikeData.length);
    let selectedBike = bikeData[randomIndex];
    bikeName.textContent = selectedBike.name;
    bikeImage.src = selectedBike.img;
}

targetButton.onclick = randomizeBike