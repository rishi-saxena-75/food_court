document.addEventListener('DOMContentLoaded', function() {
  fetch('/api/menu')
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    })
    .then(data => {
      const container = document.getElementById('card-container');
      container.innerHTML = '';

      let cardsHTML = '';

      data.forEach(item => {

        cardsHTML += `
          <div class="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">  <!-- Responsive columns -->
            <div class="card h-100 border-0 shadow-sm">  <!-- Full height card -->
              <img src="${item.image || 'img/menu1.jpg'}" class="card-img-top img-fluid" alt="${item.name}" style="height: 200px; object-fit: cover;">
              <div class="card-body text-center d-flex flex-column">
                <h5 class="card-title">${item.name || 'Item Name'}</h5>
                <p class="card-text flex-grow-1">${item.description || 'This is a wider card with supporting text.'}</p>
                <p class="text-warning fw-bold">₹ ${item.price || 129}</p>
                <button class="btn btn-warning btn-add mt-auto">ADD</button>
              </div>
            </div>
          </div>
        `;
      });

      container.innerHTML = cardsHTML;  // Ek baar mein set kar do
    })
    .catch(error => {
      console.error('Error fetching data:', error);
      document.getElementById('card-container').innerHTML = '<p class="text-danger text-center">Menu load nahi ho paya. Please try later.</p>';
    });
});