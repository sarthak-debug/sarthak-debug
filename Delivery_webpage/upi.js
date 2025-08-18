document.getElementById('upiPaymentForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const upiId = document.getElementById('upiId').value;
  const amount = document.getElementById(${total.toFixed(2)}).value;
  
  // Basic validation for UPI ID format
  if (!validateUpiId(upiId)) {
    alert('Please enter a valid UPI ID');
    return;
  }

  // Simulate payment process
  document.getElementById('paymentStatus').textContent = `Processing payment of ₹${amount} via UPI ID: ${upiId}...`;
  
  setTimeout(function() {
    document.getElementById('paymentStatus').textContent = `Payment of ₹${amount} completed successfully!`;
  }, 2000);
 
}

);

function validateUpiId(upiId) {
  // Simple regex to check basic UPI ID format
  const upiPattern = /^[\w.-]+@[\w.-]+$/;
  return upiPattern.test(upiId);
}
