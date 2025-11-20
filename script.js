document.addEventListener('DOMContentLoaded', function() {
    const salesForm = document.getElementById('salesForm');
    const salesBody = document.getElementById('salesBody');
    const totalSalesDiv = document.getElementById('totalSales');
    let totalSales = 0;

    salesForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const product = document.getElementById('product').value;
        const quantity = parseInt(document.getElementById('quantity').value);
        const price = parseFloat(document.getElementById('price').value);
        const date = document.getElementById('date').value;
        const totalPrice = quantity * price;
        
        // Add to table
        const row = salesBody.insertRow();
        row.insertCell(0).textContent = product;
        row.insertCell(1).textContent = quantity;
        row.insertCell(2).textContent = `$${price.toFixed(2)}`;
        row.insertCell(3).textContent = `$${totalPrice.toFixed(2)}`;
        row.insertCell(4).textContent = date;
        
        // Delete button
        const deleteCell = row.insertCell(5);
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', function() {
            totalSales -= totalPrice;
            updateTotal();
            row.remove();
        });
        deleteCell.appendChild(deleteBtn);
        
        // Update total
        totalSales += totalPrice;
        updateTotal();
        
        // Reset form
        salesForm.reset();
    });
    
    function updateTotal() {
        totalSalesDiv.textContent = `Total Sales: $${totalSales.toFixed(2)}`;
    }
});