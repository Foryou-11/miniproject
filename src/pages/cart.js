export function cartpage() {
    document.querySelector('#app').innerHTML = `
<div class="mx-auto max-w-2xl text-yellow-100">
  <h1 class="text-2xl font-bold">ตะกร้าสินค้า</h1>

  <div class="mt-4 space-y-3">
    <div class="flex items-center justify-between rounded-lg border border-yellow-700 bg-yellow-950/60 p-4">
      <div>
        <p class="font-semibold">มังงะ เล่ม 1</p>
        <p class="text-sm text-yellow-300">จำนวน: 1 เล่ม</p>
      </div>
      <p class="font-medium">95 บาท</p>
    </div>

    <div class="flex items-center justify-between rounded-lg border border-yellow-700 bg-yellow-950/60 p-4">
      <div>
        <p class="font-semibold">มังงะ เล่ม 2</p>
        <p class="text-sm text-yellow-300">จำนวน: 1 เล่ม</p>
      </div>
      <p class="font-medium">110 บาท</p>
    </div>
  </div>

  <div class="mt-4 rounded-lg border border-yellow-700 bg-yellow-950/60 p-4">
    <div class="flex items-center justify-between text-sm text-yellow-300">
      <span>ค่าหนังสือรวม</span>
      <span>205 บาท</span>
    </div>
    <div class="mt-1 flex items-center justify-between text-sm text-yellow-300">
      <span>ค่าจัดส่ง</span>
      <span>30 บาท</span>
    </div>
    <div class="mt-3 flex items-center justify-between border-t border-yellow-800 pt-3 font-bold">
      <span>ยอดชำระทั้งหมด</span>
      <span>235 บาท</span>
    </div>

    <button class="mt-4 w-full rounded-lg bg-yellow-900 px-6 py-3 font-medium text-white hover:bg-yellow-800">
      สั่งซื้อ
    </button>
  </div>

  <a href="/product" class="mt-6 inline-block text-sm underline hover:text-white">
    ← กลับหน้าสินค้า
  </a>
</div>
`
}