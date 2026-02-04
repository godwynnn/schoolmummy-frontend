import React from 'react'
import { ArrowRight, LucideBadge } from 'lucide-react'
import { Icon } from 'lucide-react'
import { submitRequest } from '../../utils/submitRequest'
import { useState, useEffect, useRef,useMemo } from 'react'
import { useModalContext } from '../../contexts/ModalContext'
import ChildReport from './components/ChildReport'
import ChildrenCard from './components/ChildrenCard'
import { Link } from 'react-router-dom'

import AddChild from './components/AddChild'
import { Search } from 'lucide-react'
import CircularLoading from '../../components/CircularLoading'
import CustomVerticalTab from '../../components/CustomVerticalTab'

import { UserPlus2 } from 'lucide-react'
import { GraduationCap,DoorOpen } from 'lucide-react'
import { TrendingUp } from 'lucide-react'
import { ChevronRight } from 'lucide-react'
import { UserPlus } from 'lucide-react'
import { UserPlus2Icon } from 'lucide-react'
import { Globe } from 'lucide-react'
import Overview from './components/Overview'
import ChildrenTab from './components/ChildrenTab'
import { useUserContext } from "../../contexts/UserContext";
import RequestSchoolChildAccess from '../school/RequestSchoolChildAccess'


export default function ParentDashboard() {

  const [children, setChildren] = useState([])
  const { setModalStatus } = useModalContext()
  const [loading, setLoading] = useState(true)
  const {user}=useUserContext()

  

  useEffect(() => {
    setLoading(true)
    submitRequest({
      url: '/parent/children',
      method: 'GET',
      onSuccess: (res) => {
        setChildren(res?.data)
        setLoading(false)

      }
    })
  }, [])

  const tools=useMemo(()=>[
      {
        label: "Overview",
        value: "overview",
        icon: Globe,
        content: <Overview setModalStatus={setModalStatus} 
        children={children} setChildren={setChildren} user={user} />,
     
      },

      {
        label: "Your Kids",
        value: "your_kids",
        icon: GraduationCap,
        content: <ChildrenTab  children={children} setModalStatus={setModalStatus} setChildren={setChildren}/>,
     
      },
      // {
      //   label: "Request Access",
      //   value: "Request_access",
      //   icon: DoorOpen,
      //   content: <RequestSchoolChildAccess  children={children} />,
     
      // },

  ])

  return (

    <>
      {!loading ?

        
          <CustomVerticalTab tools={tools}  defaultTab={'overview'} title={'Parent Dashboard'}/>

    
        :


        <CircularLoading />

      }
    </>

  )
}
