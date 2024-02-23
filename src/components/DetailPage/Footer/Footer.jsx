import { MDBFooter } from 'mdb-react-ui-kit'
import React from 'react'
import { colourTheme } from '../../../config'

export default function Footer() {
  return (
    <MDBFooter bgColor='light' className='text-center text-lg-left mt-3'>
    <div className='text-center p-3' style={{ backgroundColor: 'ButtonShadow' }}>
      &copy; {new Date().getFullYear()} Copyright:{' '}
      <a className='text-dark' >
        Ray.
      </a>
    </div>
  </MDBFooter>
  )
}
