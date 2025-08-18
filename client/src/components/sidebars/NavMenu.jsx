import menu from '@/components/headers/menu'
import { ConditionRender } from '@/components/layouts'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { cn } from '@/lib/utils'
import { ChevronDown } from 'lucide-react'
import React, { Fragment, useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

const NavMenu = () => {
  const [activeTabs, setActiveTabs] = useState([])
  const location = useLocation()

  const handleTabsActive = idTab => {
    const hasTab = activeTabs.some(el => el === idTab)
    if(hasTab){
      setActiveTabs(activeTabs.filter(el => el !== idTab))
    }else{
      setActiveTabs([...activeTabs, idTab])
    }
  }

  useEffect(() => {
    const activedSub = menu.find((el) => el.subs?.some((sub) => sub.path === location.pathname))
    if(activedSub){
      setActiveTabs((prev) => [...prev.filter((el) => el !== activedSub.id), activedSub.id])
    }
  },[location.pathname])

  return (
    <div>
      {menu.map((el) => (
        <Fragment key={el.id}>
          <ConditionRender show={el.hasSub}>
            <Collapsible
              open={activeTabs.includes(el.id)}
            >
              <CollapsibleTrigger onClick={() => handleTabsActive(el.id)} className='flex items-center justify-between w-full px-4 py-2 cursor-pointer hover:bg-slate-200'>
                <p className='flex items-center gap-2'>
                  {el.icon} {el.label}
                </p>
                {activeTabs.includes(el.id) ? <ChevronDown size={14}  className='rotate-270'/> : <ChevronDown size={14} />}
              </CollapsibleTrigger>
              <CollapsibleContent>
                {el?.subs?.map((sub) => (
                  <NavLink key={sub.id} to={sub.path} className={({isActive}) => cn('px-4 pl-8 py-2 flex items-center hover:bg-slate-200 gap-2 cursor-pointer', isActive && 'bg-slate-200')}>
                    {sub.icon} {sub.label}
                  </NavLink>
                ))}
              </CollapsibleContent>
            </Collapsible>
          </ConditionRender>
          <ConditionRender show={!el.hasSub}>
            <NavLink to={el.path}
              className={({isActive}) => cn('px-4 py-2 flex items-center hover:bg-slate-200 gap-2 cursor-pointer', isActive && 'bg-slate-200')}
            >
              {el.icon} {el.label}
            </NavLink>
          </ConditionRender>
        </Fragment>
      ))}
    </div>
  )
}

export default NavMenu