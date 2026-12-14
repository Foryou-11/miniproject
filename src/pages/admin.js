export function adminpage() {
    const contact = {
        line: '@mangalab_shop',
        fb: 'MANGA LAB Store',
        phone: '0832599012',
    };

    document.querySelector('#app').innerHTML = `
<div class="mx-auto max-w-3xl text-yellow-100 space-y-6 py-4">
  <div class="flex justify-between items-center">
    <h1 class="text-3xl font-bold">แอดมิน</h1>
    <a href="/" class="text-base underline hover:text-white">← หน้าแรก</a>
  </div>
  <div class="rounded-xl border border-yellow-700 bg-yellow-950/60 p-8 space-y-3 text-lg text-yellow-300">
    <p class="text-xl font-semibold text-yellow-100">ช่องทางติดต่อเจ้าของร้าน</p>
    <p>LINE: ${contact.line}</p>
    <p>Facebook: ${contact.fb}</p>
    <p>เบอร์โทร: ${contact.phone}</p>
  </div>
</div>`;
}