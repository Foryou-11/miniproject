import './style.css'
import {homepage} from './pages/home.js'
import {productpage} from './pages/product.js'
import {cartpage} from './pages/cart.js'
import {adminpage} from './pages/admin.js'

function render() {
  const path = window.location.pathname
  console.log(path)
  if (path=='/' ){
    homepage()
  }else if (path=='/product'){
    productpage()
  }else if (path=='/cart'){
    cartpage()
  }else if (path=='/admin'){
    adminpage()  
  }else{
    document.querySelector('#app').innerHTML = `<h1> ไม่พบหน้าที่ค้นหา </h1>`
  }
}

render()