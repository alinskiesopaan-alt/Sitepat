function handleLogin() {
    // Ambil data dari input
    const nisn = document.getElementById('nisn').value;
    const token = document.getElementById('token').value;
    const captcha = document.getElementById('captchaAnswer').value;

    // Logika validasi sederhana
    if (nisn === "" || token === "") {
        alert("Waduh, NISN atau Token jangan dikosongin dong!");
        return;
    }

    // Cek jawaban 7 - 2
    if (parseInt(captcha) !== 5) {
        alert("Jawaban matematika kamu salah, ayo hitung lagi!");
        return;
    }

    // Jika semua benar, arahkan ke halaman baru
    console.log("Login Berhasil!");
    window.location.href = "dashboard.html";
}