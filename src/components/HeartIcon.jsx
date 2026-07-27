const heartPath =
  'M12 21.638h-.012C9.419 18.302 3 11.988 3 8.25 3 5.322 5.322 3 8.25 3c1.966 0 3.756 1.015 4.75 2.688C13.994 4.015 15.784 3 17.75 3 20.678 3 23 5.322 23 8.25c0 3.738-6.419 10.052-8.988 13.388h-.012z'

function HeartIcon({ liked = false, className = '' }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        d={heartPath}
        fill={liked ? '#ed4956' : 'none'}
        stroke={liked ? '#ed4956' : 'currentColor'}
        strokeWidth="1.75"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default HeartIcon
