function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0]?.toUpperCase())
    .slice(0, 2)
    .join('')
}

export function Avatar({ name }: { name: string }) {
  return (
    <div className="avatar" aria-hidden="true">
      {getInitials(name)}
    </div>
  )
}
