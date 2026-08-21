// ----- DOM references -----
const form = document.getElementById('complaintForm');
const fullName = document.getElementById('full-name');
const email = document.getElementById('email');
const orderNo = document.getElementById('order-no');
const productCode = document.getElementById('product-code');
const quantity = document.getElementById('quantity');
const complaintsGroup = document.getElementById('complaints-group');
const otherComplaint = document.getElementById('other-complaint');
const complaintDesc = document.getElementById('complaint-description');
const solutionsGroup = document.getElementById('solutions-group');
const otherSolution = document.getElementById('other-solution');
const solutionDesc = document.getElementById('solution-description');

// ---------- helper validation functions ----------
function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function isValidOrderNo(value) {
  return /^2024\d{6}$/.test(value.trim());
}

function isValidProductCode(value) {
  return /^[A-Za-z]{2}\d{2}-[A-Za-z]\d{3}-[A-Za-z]{2}\d$/.test(value.trim());
}

function isValidQuantity(value) {
  const num = Number(value);
  return Number.isInteger(num) && num > 0;
}

function isAtLeastOneChecked(groupElement) {
  const checkboxes = groupElement.querySelectorAll('input[type="checkbox"]');
  for (let cb of checkboxes) {
    if (cb.checked) return true;
  }
  return false;
}

function isAnyRadioChecked(groupElement) {
  const radios = groupElement.querySelectorAll('input[type="radio"]');
  for (let r of radios) {
    if (r.checked) return true;
  }
  return false;
}

function complaintDescValid() {
  if (!otherComplaint.checked) return true;
  return complaintDesc.value.trim().length >= 20;
}

function solutionDescValid() {
  if (!otherSolution.checked) return true;
  return solutionDesc.value.trim().length >= 20;
}

// ---------- validateForm ----------
function validateForm() {
  const fullNameVal = fullName.value.trim() !== '';
  const emailVal = isValidEmail(email.value);
  const orderVal = isValidOrderNo(orderNo.value);
  const productVal = isValidProductCode(productCode.value);
  const quantityVal = isValidQuantity(quantity.value);
  const complaintsVal = isAtLeastOneChecked(complaintsGroup);
  const complaintDescVal = complaintDescValid();
  const solutionsVal = isAnyRadioChecked(solutionsGroup);
  const solutionDescVal = solutionDescValid();

  return {
    'full-name': fullNameVal,
    'email': emailVal,
    'order-no': orderVal,
    'product-code': productVal,
    'quantity': quantityVal,
    'complaints-group': complaintsVal,
    'complaint-description': complaintDescVal,
    'solutions-group': solutionsVal,
    'solution-description': solutionDescVal
  };
}

// ---------- isValid ----------
function isValid(validationObj) {
  for (let key in validationObj) {
    if (validationObj[key] === false) return false;
  }
  return true;
}

// ---------- border styling helpers ----------
function setBorderGreen(element) {
  if (!element) return;
  element.style.borderColor = 'green';
  element.style.borderWidth = '2px';
}

function setBorderRed(element) {
  if (!element) return;
  element.style.borderColor = 'red';
  element.style.borderWidth = '2px';
}

function applyBorder(target, isValid) {
  if (!target) return;
  if (isValid) {
    setBorderGreen(target);
  } else {
    setBorderRed(target);
  }
}

// ----- validation functions for each field -----
function validateFullName() {
  const valid = fullName.value.trim() !== '';
  applyBorder(fullName, valid);
  return valid;
}

function validateEmail() {
  const valid = isValidEmail(email.value);
  applyBorder(email, valid);
  return valid;
}

function validateOrderNo() {
  const valid = isValidOrderNo(orderNo.value);
  applyBorder(orderNo, valid);
  return valid;
}

function validateProductCode() {
  const valid = isValidProductCode(productCode.value);
  applyBorder(productCode, valid);
  return valid;
}

function validateQuantity() {
  const valid = isValidQuantity(quantity.value);
  applyBorder(quantity, valid);
  return valid;
}

function validateComplaintsGroup() {
  const valid = isAtLeastOneChecked(complaintsGroup);
  applyBorder(complaintsGroup, valid);
  return valid;
}

function validateComplaintDesc() {
  if (!otherComplaint.checked) {
    complaintDesc.style.borderColor = '';
    complaintDesc.style.borderWidth = '';
    return true;
  }
  const valid = complaintDesc.value.trim().length >= 20;
  applyBorder(complaintDesc, valid);
  return valid;
}

function validateSolutionsGroup() {
  const valid = isAnyRadioChecked(solutionsGroup);
  applyBorder(solutionsGroup, valid);
  return valid;
}

function validateSolutionDesc() {
  if (!otherSolution.checked) {
    solutionDesc.style.borderColor = '';
    solutionDesc.style.borderWidth = '';
    return true;
  }
  const valid = solutionDesc.value.trim().length >= 20;
  applyBorder(solutionDesc, valid);
  return valid;
}

// ------- attach change events for text fields -------
fullName.addEventListener('change', validateFullName);
email.addEventListener('change', validateEmail);
orderNo.addEventListener('change', validateOrderNo);
productCode.addEventListener('change', validateProductCode);
quantity.addEventListener('change', validateQuantity);

// Also add input events to provide immediate feedback while typing
// but the tests specifically check for change events
fullName.addEventListener('input', validateFullName);
email.addEventListener('input', validateEmail);
orderNo.addEventListener('input', validateOrderNo);
productCode.addEventListener('input', validateProductCode);
quantity.addEventListener('input', validateQuantity);

// Complaint description
complaintDesc.addEventListener('change', function() {
  if (otherComplaint.checked) {
    validateComplaintDesc();
  } else {
    complaintDesc.style.borderColor = '';
    complaintDesc.style.borderWidth = '';
  }
});

// Also add input for immediate feedback
complaintDesc.addEventListener('input', function() {
  if (otherComplaint.checked) {
    validateComplaintDesc();
  } else {
    complaintDesc.style.borderColor = '';
    complaintDesc.style.borderWidth = '';
  }
});

// Solution description
solutionDesc.addEventListener('change', function() {
  if (otherSolution.checked) {
    validateSolutionDesc();
  } else {
    solutionDesc.style.borderColor = '';
    solutionDesc.style.borderWidth = '';
  }
});

// Also add input for immediate feedback
solutionDesc.addEventListener('input', function() {
  if (otherSolution.checked) {
    validateSolutionDesc();
  } else {
    solutionDesc.style.borderColor = '';
    solutionDesc.style.borderWidth = '';
  }
});

// Complaint checkboxes
const complaintCheckboxes = complaintsGroup.querySelectorAll('input[type="checkbox"]');
complaintCheckboxes.forEach(cb => {
  cb.addEventListener('change', function(e) {
    validateComplaintsGroup();
    if (e.target.id === 'other-complaint') {
      if (otherComplaint.checked) {
        validateComplaintDesc();
      } else {
        complaintDesc.style.borderColor = '';
        complaintDesc.style.borderWidth = '';
      }
    }
  });
});

// Solution radios
const solutionRadios = solutionsGroup.querySelectorAll('input[type="radio"]');
solutionRadios.forEach(r => {
  r.addEventListener('change', function(e) {
    validateSolutionsGroup();
    if (e.target.id === 'other-solution') {
      if (otherSolution.checked) {
        validateSolutionDesc();
      } else {
        solutionDesc.style.borderColor = '';
        solutionDesc.style.borderWidth = '';
      }
    }
  });
});

// ---------- submit handler ----------
form.addEventListener('submit', function(e) {
  e.preventDefault();

  // Validate all fields
  const validation = validateForm();
  const allValid = isValid(validation);

  // Apply borders to all fields based on validation
  applyBorder(fullName, validation['full-name']);
  applyBorder(email, validation['email']);
  applyBorder(orderNo, validation['order-no']);
  applyBorder(productCode, validation['product-code']);
  applyBorder(quantity, validation['quantity']);
  applyBorder(complaintsGroup, validation['complaints-group']);
  
  if (otherComplaint.checked) {
    applyBorder(complaintDesc, validation['complaint-description']);
  } else {
    complaintDesc.style.borderColor = '';
    complaintDesc.style.borderWidth = '';
  }
  
  applyBorder(solutionsGroup, validation['solutions-group']);
  
  if (otherSolution.checked) {
    applyBorder(solutionDesc, validation['solution-description']);
  } else {
    solutionDesc.style.borderColor = '';
    solutionDesc.style.borderWidth = '';
  }

  if (allValid) {
    alert('✅ Complaint submitted successfully!');
  } else {
    alert('❌ Form contains errors. Please correct the highlighted fields.');
  }
});

// ---- ensure functions are globally accessible ----
window.validateForm = validateForm;
window.isValid = isValid;