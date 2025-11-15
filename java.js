<script>
document.getElementById('yapping-link').addEventListener('click', function(e) {
    e.preventDefault(); // mencegah reload halaman

    const resultDiv = document.getElementById('yapping-result');
    resultDiv.innerHTML = `
        <p><strong>Yapping</strong> berasal dari kata bahasa Inggris "yap", yang berarti mengoceh atau berbicara terus-menerus.</p>
        <p>Dalam konteks media sosial, yapping sering menggambarkan seseorang yang:</p>
        <ul>
            <li>Suka ngomong panjang lebar</li>
            <li>Banyak cerita random</li>
            <li>Cerewet tapi lucu</li>
            <li>Kadang nyerocos tanpa henti</li>
        </ul>
        <p>Contoh kalimat:</p>
        <ul>
            <li>"Dia yapping mulu kalau udah nyaman."</li>
            <li>"Bro mulai yapping lagi…"</li>
            <li>"Stop yapping 😭."</li>
        </ul>
        <button id="close-btn">Tutup</button>
    `;
    resultDiv.style.display = 'block';
    resultDiv.scrollIntoView({ behavior: 'smooth' });

    // Tambahkan event listener untuk tombol tutup
    document.getElementById('close-btn').addEventListener('click', function() {
        resultDiv.style.display = 'none';
    });
});
</script>
