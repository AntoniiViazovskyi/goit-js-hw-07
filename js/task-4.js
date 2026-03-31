const form = document.querySelector('.login-form')
form.addEventListener('submit', handleSubmit)

function handleSubmit(event) {
  event.preventDefault()
  const pastedEmail = event.target.elements.email.value.trim()
  const pastedPassword = event.target.elements.password.value.trim()
  if (pastedEmail === '' || pastedPassword === '') {
    alert('All form fields must be filled in')
  } else {
    const formResult = {
      email: pastedEmail,
      password: pastedPassword
    }
    console.log(formResult)
    form.reset()
  }
}
