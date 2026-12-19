function BrandLogo({ tone = 'gold', size = 'md', className = '' }) {
  const sizeClass = {
    xs: 'h-7 w-7',
    sm: 'h-9 w-9',
    md: 'h-11 w-11',
    lg: 'h-14 w-14',
    xl: 'h-16 w-16',
  }[size] || 'h-11 w-11'

  const filterClass = {
    gold: 'logo-gold',
    ivory: 'logo-ivory',
    espresso: 'logo-espresso',
  }[tone] || 'logo-gold'

  return (
    <img
      alt=""
      aria-hidden="true"
      className={`${sizeClass} shrink-0 object-contain select-none ${filterClass} ${className}`}
      src="/rayyon-logo-sm.png"
    />
  )
}

export default BrandLogo
