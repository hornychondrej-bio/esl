// "QR code" button: shows the address of this page as a QR code for students to scan.
document.getElementById('share').addEventListener('click', () => {
    const url = location.href.split('#')[0];
    const qr = qrcode(0, 'M');
    qr.addData(url);
    qr.make();
    document.getElementById('qr').innerHTML = qr.createSvgTag({ cellSize: 8, margin: 32, scalable: true });
    document.getElementById('qr-url').textContent = url;
    document.getElementById('qr-dialog').showModal();
});
document.getElementById('qr-close').addEventListener('click', () => document.getElementById('qr-dialog').close());
