import './style.css'
import {homepage} from './pages/home.js'
import {profilepage} from './pages/profile.js'

function render() {
  const path = window.location.pathname
  console.log(path)
  if (path=='/' ){
    homepage()
  }else if (path=='/profile'){
    profilepage()
  }else{
    document.querySelector('#app').innerHTML = `<h1> ไม่พบหน้าที่ค้นหา </h1>`
  }
}

render()