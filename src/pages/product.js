export function productpage() {
document.querySelector('#app').innerHTML = `
<h1 class="text-3xl font-bold">สินค้า</h1>
<p class="mt-2">ชื่อ: [ชื่อสินค้า]</p>
<p>ราคา: [ราคา]</p>
<a href="/" class="mt-6 inline-block underline">
← กลับหน้าแรก
</a>
`
}