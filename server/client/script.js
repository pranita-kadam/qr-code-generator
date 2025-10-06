const form = document.getElementById('qr-form');
const qrResult = document.getElementById('qr-result');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('qr-id').value;
    const price = document.getElementById('qr-price').value;

    const response = await fetch('http://localhost:3000/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, price })
    });

    const data = await response.json();
    if (data.qrCode) {
        qrResult.innerHTML = `<img src="${data.qrCode}" alt="QR Code">`;
    } else {
        qrResult.innerText = 'Error generating QR Code';
    }
});
