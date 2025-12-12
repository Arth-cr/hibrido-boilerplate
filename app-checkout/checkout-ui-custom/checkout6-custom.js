/******/ (function() { // webpackBootstrap
var __webpack_exports__ = {};
/*!*********************************************!*\
  !*** ./src/arquivos/js/checkout6-custom.js ***!
  \*********************************************/
const resizeImage = function () {
  const productItem = document.querySelectorAll('.product-image img')
  productItem.forEach(function (item) {
    const src = item.getAttribute('src')
    if (window.innerWidth < 767) {
      const newSrc = src.replace('-55-55', '-150-190')
      item.setAttribute('src', newSrc)
    } else {
      const newSrc = src.replace('-55-55', '-70-90')
      item.setAttribute('src', newSrc)
    }
    item.classList.add('active')
  })
}

const dataLayerToDispatchEvents = setInterval(function () {
  // const dataLayerCartLoaded = window.dataLayer.filter(function (item) {
  //   return item.event == 'gtm.load'
  // })

  // if (dataLayerCartLoaded.length) {
  setTimeout(function () {
    setInterval(function () {
      resizeImage()
    }, 1000)
  }, 1000)
  clearInterval(dataLayerToDispatchEvents)
  // }
}, 500)

/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY2hlY2tvdXQ2LWN1c3RvbS5qcyIsIm1hcHBpbmdzIjoiOzs7OztBQUFBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsTUFBTTtBQUNOO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIOztBQUVBO0FBQ0E7QUFDQTtBQUNBLE1BQU07O0FBRU47QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0wsR0FBRztBQUNIO0FBQ0E7QUFDQSxDQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vY2hlY2tvdXQvLi9zcmMvYXJxdWl2b3MvanMvY2hlY2tvdXQ2LWN1c3RvbS5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJjb25zdCByZXNpemVJbWFnZSA9IGZ1bmN0aW9uICgpIHtcbiAgY29uc3QgcHJvZHVjdEl0ZW0gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCcucHJvZHVjdC1pbWFnZSBpbWcnKVxuICBwcm9kdWN0SXRlbS5mb3JFYWNoKGZ1bmN0aW9uIChpdGVtKSB7XG4gICAgY29uc3Qgc3JjID0gaXRlbS5nZXRBdHRyaWJ1dGUoJ3NyYycpXG4gICAgaWYgKHdpbmRvdy5pbm5lcldpZHRoIDwgNzY3KSB7XG4gICAgICBjb25zdCBuZXdTcmMgPSBzcmMucmVwbGFjZSgnLTU1LTU1JywgJy0xNTAtMTkwJylcbiAgICAgIGl0ZW0uc2V0QXR0cmlidXRlKCdzcmMnLCBuZXdTcmMpXG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IG5ld1NyYyA9IHNyYy5yZXBsYWNlKCctNTUtNTUnLCAnLTcwLTkwJylcbiAgICAgIGl0ZW0uc2V0QXR0cmlidXRlKCdzcmMnLCBuZXdTcmMpXG4gICAgfVxuICAgIGl0ZW0uY2xhc3NMaXN0LmFkZCgnYWN0aXZlJylcbiAgfSlcbn1cblxuY29uc3QgZGF0YUxheWVyVG9EaXNwYXRjaEV2ZW50cyA9IHNldEludGVydmFsKGZ1bmN0aW9uICgpIHtcbiAgLy8gY29uc3QgZGF0YUxheWVyQ2FydExvYWRlZCA9IHdpbmRvdy5kYXRhTGF5ZXIuZmlsdGVyKGZ1bmN0aW9uIChpdGVtKSB7XG4gIC8vICAgcmV0dXJuIGl0ZW0uZXZlbnQgPT0gJ2d0bS5sb2FkJ1xuICAvLyB9KVxuXG4gIC8vIGlmIChkYXRhTGF5ZXJDYXJ0TG9hZGVkLmxlbmd0aCkge1xuICBzZXRUaW1lb3V0KGZ1bmN0aW9uICgpIHtcbiAgICBzZXRJbnRlcnZhbChmdW5jdGlvbiAoKSB7XG4gICAgICByZXNpemVJbWFnZSgpXG4gICAgfSwgMTAwMClcbiAgfSwgMTAwMClcbiAgY2xlYXJJbnRlcnZhbChkYXRhTGF5ZXJUb0Rpc3BhdGNoRXZlbnRzKVxuICAvLyB9XG59LCA1MDApXG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=