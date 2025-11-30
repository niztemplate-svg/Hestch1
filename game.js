const laptops = [
  {
    brand: 'ACER ',
    model: 'E5-575',
    specs: 'i3, 4GB RAM, 128GB SSD',
    price: 2750000,
    image: '1.jpg'
  },
  {
    brand: 'ASUS',
    model: 'E203M',
    specs: 'CELERON, 2GB RAM, 128GB SSD',
    price: 2500000,
    image: '2.jpg'
  },
  {
    brand: 'LENOVO',
    model: '82C6',
    specs: 'AMD 3020E, 8GB RAM, 256 GB SSD',
    price: 3500000,
    image: '3.jpg'
  },
  {
    brand: 'ASUS',
    model: 'VIVOBOOK S14/15',
    specs: 'i3, 4GB, RTX 128 GB SSD',
    price: 3250000,
    image: '4.jpg'
  },
  {
    brand: 'LENOVO',
    model: '80R5',
    specs: 'i5, 6GB RAM, 256GB SSD',
    price: 4500000,
    image: '5.jpg'
  },{
    brand: 'Lenovo',
    model: 'IDEAFLEX5 14',
    specs: 'i3 GEN 11, 8GB RAM, 512GB SSD',
    price: 6000000,
    image: '6.jpg'
  }, {
  brand: 'THINKPAD',
  model: 'T640S',
  specs: 'i5 GEN 6, 8GB RAM, 256 GB SSD',
  price: 3100000,
  image: '8.jpg'
}, {
  brand: 'DELL',
  model: '7400',
  specs: 'i5 GEN 8, 8GB RAM, 256GB SSD',
  price: 3800000,
  image: '9.jpg'
}, {
  brand: 'Lenovo',
  model: '80M1',
  specs: 'CELERON, 4GB RAM, 128 GB SSD',
  price: 2700000,
  image: '10.jpg'
}, {
  brand: 'ACER',
  model: 'ASPIRE E1432',
  specs: 'CELERON, 4GB RAM, 320GB HDD',
  price: 1500000,
  image: '11.jpg'
}
  
];

// Tambahkan produk dummy hingga 25
while (laptops.length < 10) {
  const num = laptops.length + 1;
  laptops.push({
    brand: 'BrandX',
    model: `Model-${num}`,
    specs: 'i5, 8GB RAM, 512GB SSD',
    price: 12000000 + (num * 100000),
    image: `img/default-${(num % 5) + 1}.jpg`
  });
}

const productList = document.querySelector('.product-list');
const searchInput = document.getElementById('search');
const modelFilter = document.getElementById('modelFilter');

function showLaptops(filtered = laptops) {
  productList.innerHTML = '';
  filtered.forEach(laptop => {
    const item = document.createElement('div');
    item.className = 'product';
    item.innerHTML = `
      <img src="${laptop.image}" alt="${laptop.brand} ${laptop.model}" />
      <h3>${laptop.brand} ${laptop.model}</h3>
      <p>${laptop.specs}</p>
      <p><strong>Rp ${laptop.price.toLocaleString('id-ID')}</strong></p>
      <button onclick="buyLaptop('${laptop.brand} ${laptop.model}')">Beli via WhatsApp</button>
    `;
    productList.appendChild(item);
  });
}

searchInput.addEventListener('input', (e) => {
  const val = e.target.value.toLowerCase();
  const matchedBrands = laptops.filter(l => l.brand.toLowerCase().includes(val));
  const uniqueModels = [...new Set(matchedBrands.map(l => l.model))];

  if (matchedBrands.length && val !== '') {
    modelFilter.style.display = 'inline-block';
    modelFilter.innerHTML = `<option value="">Pilih Model</option>`;
    uniqueModels.forEach(model => {
      const opt = document.createElement('option');
      opt.value = model;
      opt.textContent = model;
      modelFilter.appendChild(opt);
    });
    showLaptops([]); // Kosongkan
  } else {
    modelFilter.style.display = 'none';
    showLaptops(laptops);
  }
});

modelFilter.addEventListener('change', () => {
  const selectedModel = modelFilter.value;
  const filtered = laptops.filter(l => l.model === selectedModel);
  showLaptops(filtered);
});

function buyLaptop(model) {
  const message = encodeURIComponent(`Halo, saya ingin membeli laptop ${model}. Apakah masih tersedia?`);
  const phone = '6283114779589';
  window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
}

document.getElementById('burger').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('active');
});

showLaptops();
