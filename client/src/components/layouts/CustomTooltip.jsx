import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import React from 'react'
import PropTypes from 'prop-types'

const CustomTooltip = ({content, trigger}) => {
  return (
    <TooltipProvider>
        <Tooltip>
            <TooltipTrigger className='cursor-pointer'>{trigger}</TooltipTrigger>
            <TooltipContent>{content}</TooltipContent>
        </Tooltip>
    </TooltipProvider>
  )
}

export default CustomTooltip
CustomTooltip.propTypes = {
    content: PropTypes.node.isRequired,
    trigger: PropTypes.node.isRequired
}