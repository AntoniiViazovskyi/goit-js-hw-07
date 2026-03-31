const allItems = document.querySelectorAll('.item')
console.log(`Number of categories: ${allItems.length}`)
allItems.forEach((item) => {
  const itemTitle = item.querySelector('h2').textContent
  const li = item.querySelectorAll('li')
  console.log(`Category: ${itemTitle}`)
  console.log(`Elements: ${li.length}`)
})
