// One shared formatter (creating an Intl.NumberFormat is relatively expensive,
// so it is built once instead of on every call).
const formatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

export function formatPrice(price) {
  return formatter.format(price)
}
