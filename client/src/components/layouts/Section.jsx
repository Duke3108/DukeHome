import React from 'react'
import PropTypes from 'prop-types'
import { cn } from '@/lib/utils'

const Section = ({ title, children, classname, isBack, onBack}) => {
  return (
    <div className={cn("rounded-md bg-white space-y-6 p-6 border-slate-200", classname)}>
      <h2 className='text-2xl font-bold'>{title}</h2>
      {children}
    </div>
  )
}

export default Section
Section.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  classname: PropTypes.string,
  isBack: PropTypes.bool,
  onBack: PropTypes.func
}