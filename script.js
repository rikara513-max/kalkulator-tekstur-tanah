// Logika utama untuk Kalkulator Tekstur Tanah
let canvas = document.getElementById('soilCanvas');
let ctx = canvas.getContext('2d');
let soilDiagramImage = new Image();
soilDiagramImage.src = 'Segitiga_Tanah .png'; // Pastikan nama file gambar Anda benar
let currentSand = 0;
let currentSilt = 0;
let currentClay = 0;

// Fungsi untuk menggambar diagram di kanvas
soilDiagramImage.onload = function() {
    drawSoilDiagram();
};

function drawSoilDiagram() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(soilDiagramImage, 0, 0, canvas.width, canvas.height);

    if (currentSand + currentSilt + currentClay === 100 && currentSand >= 0 && currentSilt >= 0 && currentClay >= 0) {
        drawPoint(currentSand, currentSilt, currentClay);
    }
}

function hitungTeksturTanah() {
    const sandInput = parseFloat(document.getElementById('sand').value);
    const siltInput = parseFloat(document.getElementById('silt').value);
    const clayInput = parseFloat(document.getElementById('clay').value);
    const hasilTanah = document.getElementById('hasilTanah');

    if (isNaN(sandInput) || isNaN(siltInput) || isNaN(clayInput) || sandInput < 0 || siltInput < 0 || clayInput < 0) {
        hasilTanah.textContent = 'Masukkan persentase yang valid (≥ 0).';
        hasilTanah.style.color = '#dc3545';
        currentSand = currentSilt = currentClay = -1;
        drawSoilDiagram();
        return;
    }

    const total = sandInput + siltInput + clayInput;
    if (Math.abs(total - 100) > 0.1) {
        hasilTanah.textContent = `Total persentase harus 100%. Total Anda: ${total.toFixed(1)}%.`;
        hasilTanah.style.color = '#dc3545';
        currentSand = currentSilt = currentClay = -1;
        drawSoilDiagram();
        return;
    }

    currentSand = sandInput;
    currentSilt = siltInput;
    currentClay = clayInput;

    let tekstur = 'Tidak diketahui';

    if (currentClay >= 40) {
        tekstur = "Lempung";
    } else if (currentClay >= 20 && currentSand >= 45) {
        tekstur = "Lempung Berpasir";
    } else if (currentClay >= 20 && currentSilt >= 40) {
        tekstur = "Lempung Berdebu";
    } else if (currentClay >= 27 && currentClay < 40 && currentSand >= 20 && currentSand <= 45) {
        tekstur = "Lempung Liat Berpasir";
    } else if (currentClay >= 20 && currentClay < 27 && currentSilt >= 40) {
        tekstur = "Lempung Liat Berdebu";
    } else if (currentClay >= 7 && currentClay < 27 && currentSand > 20 && currentSand <= 52 && currentSilt < 50) {
        tekstur = "Lempung Liat";
    } else if (currentSilt >= 80 || (currentSilt >= 50 && currentClay < 20)) {
        tekstur = "Debu";
    } else if (currentSand >= 70 && currentClay < 20 && currentSilt < 15) {
        tekstur = "Pasir";
    } else if (currentSand >= 45 && currentSand < 80 && currentSilt < 20 && currentClay < 7) {
        tekstur = "Lempung Berpasir";
    } else {
        tekstur = "Lempung";
    }

    hasilTanah.textContent = `Tekstur Tanah: ${tekstur}`;
    hasilTanah.style.color = '#2e8b57';
    
    drawSoilDiagram();
}

function resetTanah() {
    document.getElementById('sand').value = '';
    document.getElementById('silt').value = '';
    document.getElementById('clay').value = '';
    document.getElementById('hasilTanah').textContent = '';
    
    currentSand = currentSilt = currentClay = -1;
    drawSoilDiagram();
}

// Fungsi untuk menggambar titik di kanvas
function drawPoint(sand, silt, clay) {
    // ---- GUNAKAN KOORDINAT DI SINI ----
    const px_lempung = 250; 
    const py_lempung = 20;

    const px_pasir = 40;
    const py_pasir = 413;

    const px_debu = 460;
    const py_debu = 413;
    // ------------------------------------

    // Rumus matematis yang akurat menggunakan koordinat sudut
    const pX = (sand / 100 * px_pasir) + (silt / 100 * px_debu) + (clay / 100 * px_lempung);
    const pY = (sand / 100 * py_pasir) + (silt / 100 * py_debu) + (clay / 100 * py_lempung);
    
    ctx.beginPath();
    ctx.arc(pX, pY, 7, 0, 2 * Math.PI); 
    ctx.fillStyle = 'red'; 
    ctx.fill();
    ctx.strokeStyle = 'black'; 
    ctx.lineWidth = 2;
    ctx.stroke();
}

drawSoilDiagram();