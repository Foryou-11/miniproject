export function productpage() {
    document.querySelector('#app').innerHTML = `
<div class="mx-auto max-w-4xl text-yellow-100">
  <h1 class="text-2xl font-bold">รายการมังงะ</h1>

  <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
    <!-- ช่องที่ 1 -->
    <div class="rounded-lg border border-yellow-700 bg-yellow-950/60 p-4">
     <img src="/img/manga1.jpg" alt="มังงะ เล่ม 1" class="mb-3 h-56 w-full rounded object-cover">
      <p class="font-semibold">ชื่อ: มังงะ เล่ม 1</p>
      <p class="mt-1 text-sm text-yellow-300">ราคา: 95 บาท</p>
      <a href="/cart" class="mt-3 inline-block rounded bg-yellow-100 px-3 py-1.5 text-sm font-medium text-yellow-950 hover:bg-yellow-200">
        เพิ่มลงตะกร้า
      </a>
    </div>

    <!-- ช่องที่ 2 -->
    <div class="rounded-lg border border-yellow-700 bg-yellow-950/60 p-4">
      <img src="/img/manga2.jpg" alt="มังงะ เล่ม 2" class="mb-3 h-56 w-full rounded object-cover">
      <p class="font-semibold">ชื่อ: มังงะ เล่ม 2</p>
      <p class="mt-1 text-sm text-yellow-300">ราคา: 110 บาท</p>
      <a href="/cart" class="mt-3 inline-block rounded bg-yellow-100 px-3 py-1.5 text-sm font-medium text-yellow-950 hover:bg-yellow-200">
        เพิ่มลงตะกร้า
      </a>
    </div>

    <!-- ช่องที่ 3 -->
    <div class="rounded-lg border border-yellow-700 bg-yellow-950/60 p-4">
      <img src="/img/manga3.jpg" alt="มังงะ เล่ม 3" class="mb-3 h-56 w-full rounded object-cover">
      <p class="font-semibold">ชื่อ: มังงะ เล่ม 3</p>
      <p class="mt-1 text-sm text-yellow-300">ราคา: 115 บาท</p>
      <a href="/cart" class="mt-3 inline-block rounded bg-yellow-100 px-3 py-1.5 text-sm font-medium text-yellow-950 hover:bg-yellow-200">
        เพิ่มลงตะกร้า
      </a>
    </div>

    <!-- ช่องที่ 4 -->
    <div class="rounded-lg border border-yellow-700 bg-yellow-950/60 p-4">
      <img src="/img/manga4.jpg" alt="มังงะ เล่ม 4" class="mb-3 h-56 w-full rounded object-cover">
      <p class="font-semibold">ชื่อ: มังงะ เล่ม 4</p>
      <p class="mt-1 text-sm text-yellow-300">ราคา: 120 บาท</p>
      <a href="/cart" class="mt-3 inline-block rounded bg-yellow-100 px-3 py-1.5 text-sm font-medium text-yellow-950 hover:bg-yellow-200">
        เพิ่มลงตะกร้า
      </a>
    </div>

    <!-- ช่องที่ 5 -->
    <div class="rounded-lg border border-yellow-700 bg-yellow-950/60 p-4">
      <img src="/img/manga5.jpg" alt="มังงะ เล่ม 5" class="mb-3 h-56 w-full rounded object-cover">
      <p class="font-semibold">ชื่อ: มังงะ เล่ม 5</p>
      <p class="mt-1 text-sm text-yellow-300">ราคา: 95 บาท</p>
      <a href="/cart" class="mt-3 inline-block rounded bg-yellow-100 px-3 py-1.5 text-sm font-medium text-yellow-950 hover:bg-yellow-200">
        เพิ่มลงตะกร้า
      </a>
    </div>

    <!-- ช่องที่ 6 -->
    <div class="rounded-lg border border-yellow-700 bg-yellow-950/60 p-4">
      <img src="/img/manga6.jpg" alt="มังงะ เล่ม 6" class="mb-3 h-56 w-full rounded object-cover">
      <p class="font-semibold">ชื่อ: มังงะ เล่ม 6</p>
      <p class="mt-1 text-sm text-yellow-300">ราคา: 120 บาท</p>
      <a href="/cart" class="mt-3 inline-block rounded bg-yellow-100 px-3 py-1.5 text-sm font-medium text-yellow-950 hover:bg-yellow-200">
        เพิ่มลงตะกร้า
      </a>
    </div>
  </div>
  
  <a href="/" class="mt-6 inline-block rounded bg-yellow-100 px-4 py-2 text-sm font-medium text-yellow-950 hover:bg-yellow-200">
    กลับหน้าแรก
  </a>
</div>
`
}