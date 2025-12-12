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
