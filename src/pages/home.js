export function homepage() {
document.querySelector('#app').innerHTML = `
<div class="mx-auto max-w-md rounded-xl border border-yellow-100 p-8 text-center">
<h1 class="text-3xl font-bold">หน้าแรก</h1>
<p class="mt-2 text-slate-600">ยินดีต้อนรับ</p>
<a href="/product"
class="mt-6 inline-block rounded-lg
bg-yellow-900 px-6 py-3 text-white">
ไปหน้าสินค้า
</a>
</div>
`
}