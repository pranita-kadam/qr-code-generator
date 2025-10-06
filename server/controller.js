const service = require('./service');

exports.generateQRCode = async (req, res) => {
    try {
        const { id, price } = req.body;
        if (!id || !price) {
            return res.status(400).json({ message: "ID and Price are required" });
        }
        const qrCode = await service.createQRCode({ id, price });
        res.status(200).json({ qrCode });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
