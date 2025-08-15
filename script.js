function initializeStorage() {
  if (!localStorage.getItem('investors')) {
    localStorage.setItem('investors', JSON.stringify({ investors: [] }));
  }
}

function handleLogin() {
  initializeStorage();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const errorDiv = document.getElementById('loginError');

  const investorsData = JSON.parse(localStorage.getItem('investors'));
  const user = investorsData.investors.find(
    (investor) => investor.email === email && investor.password === password
  );

  if (user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
    window.location.href = 'dashboard.html';
  } else {
    errorDiv.style.display = 'block';
    errorDiv.textContent = 'Invalid email or password';
  }
}

function handleSignup() {
  initializeStorage();
  const fullName = document.getElementById('fullName').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  const agreeTerms = document.getElementById('agreeTerms').checked;
  const errorDiv = document.getElementById('signupError');

  if (!fullName || !email || !password || !confirmPassword) {
    errorDiv.style.display = 'block';
    errorDiv.textContent = 'All fields are required';
    return;
  }

  if (password !== confirmPassword) {
    errorDiv.style.display = 'block';
    errorDiv.textContent = 'Passwords do not match';
    return;
  }

  if (!agreeTerms) {
    errorDiv.style.display = 'block';
    errorDiv.textContent = 'You must agree to the Terms and Conditions';
    return;
  }

  const investorsData = JSON.parse(localStorage.getItem('investors'));
  if (investorsData.investors.some((investor) => investor.email === email)) {
    errorDiv.style.display = 'block';
    errorDiv.textContent = 'Email already registered';
    return;
  }

  const newInvestor = {
    fullName,
    email,
    password,
    walletBalance: 1000.00, // Default starting balance
    investedCrypto: 0.00,   // Default BTC
    stake: 0.00,            // Default stake
    roi: 0.00               // Default ROI percentage
  };

  investorsData.investors.push(newInvestor);
  localStorage.setItem('investors', JSON.stringify(investorsData));
  localStorage.setItem('currentUser', JSON.stringify(newInvestor));
  window.location.href = 'dashboard.html';
}

function displayDashboard() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  if (!currentUser) {
    window.location.href = 'login.html';
    return;
  }

  document.getElementById('userName').textContent = currentUser.fullName;
  document.getElementById('walletBalance').textContent = `$${currentUser.walletBalance.toFixed(2)}`;
  document.getElementById('investedCrypto').textContent = `${currentUser.investedCrypto.toFixed(2)} BTC`;
  document.getElementById('stake').textContent = `$${currentUser.stake.toFixed(2)}`;
  document.getElementById('roi').textContent = `${currentUser.roi.toFixed(2)}%`;
}

function logout() {
  localStorage.removeItem('currentUser');
}