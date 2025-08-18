import React, { useState } from 'react'
import PropTypes from 'prop-types'

const Image = ({src, fallbackSrc,alt = 'ALT', ...props}) => {
    const [imageUrl, setImageUrl] = useState(src)
  return (
    <img src={imageUrl} alt={alt} onError={() => setImageUrl(fallbackSrc)} {...props} />
  )
}

export default Image
Image.propTypes = {
  src: PropTypes.string.isRequired,
  fallbackSrc: PropTypes.string,
  alt: PropTypes.string
}