const QRCode = require('qrcode');

exports.createQRCode = async (data) => {
    const qrData = `ID: ${data.id}, Price: ${data.price}`;
    try {
        const qrCodeURL = await QRCode.toDataURL(qrData);
        return qrCodeURL;
    } catch (err) {
        throw new Error('Failed to generate QR Code');
    }
};
