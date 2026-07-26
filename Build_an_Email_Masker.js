function maskEmail (email) {
  const start = email[0]
  const end_index = email.indexOf('@') - 1
  const starts = email.slice(1, end_index)

  return start + '*'.repeat(starts.length) + email.slice(end_index)
}

const email = "apple.pie@example.com"

console.log(maskEmail(email))