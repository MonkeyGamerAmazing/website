const btn = document.getElementById("btn");
const verse = document.getElementById("verse");
const translation = document.getElementById("translation");
const surahName = document.getElementById("surahName");
const ayahNumber = document.getElementById("ayahNumber");

async function randomizeVerse() {
    let randomIndex = Math.floor(Math.random() * 6236);
    try {
        const response = await fetch(`https://api.alquran.cloud/v1/ayah/${randomIndex}`,);
        const data = await response.json();
        verse.textContent = data.data.text;
        surahName.textContent = `${data.data.surah.englishName}:`;
        ayahNumber.textContent = data.data.numberInSurah;
    } 
    catch (error) {
        console.log("it is an error");
    }
    try {
        const response = await fetch(`https://api.alquran.cloud/v1/ayah/${randomIndex}/en.sahih`,);
        const data = await response.json();
        translation.textContent = data.data.text;
    } 
    catch (error) {
        console.log("it is an error");
    }
}