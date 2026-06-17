'use client'

import React, { useEffect, useState } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
// import FormInfoCollab from './FormInfoCollab';
// import Overview from './Overview';
import { CollaboratorsInterface } from '@/interface/auth'
import { getProfileCollaborators } from '@/redux/store/slices/auth/auth.action'
import { openLogin } from '@/redux/store/slices/auth/authModal.reducer'
import { AppDispatch, RootState } from '@/redux/store/store'
import { useDispatch, useSelector } from 'react-redux'

import CollaboratorRegisterBanner from './CollaboratorRegisterBanner'

export const CollaboratorOverview = () => {
  const dispatch = useDispatch<AppDispatch>()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<CollaboratorsInterface>()
  const affiliate = useSelector((state: RootState) => state.auth.affiliate)

  const statusCollaborator = (
    data?.status ||
    affiliate?.status ||
    'DRAFT'
  ).toUpperCase()


  const fetchProfile = async () => {
    try {
      setLoading(true)
      const res = await dispatch(getProfileCollaborators())
      setData(res)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProfile()
  }, [])

  if (statusCollaborator === 'DRAFT') {
    return <CollaboratorRegisterBanner />
  }

  // if (statusCollaborator === "ACTIVE" || statusCollaborator === "INACTIVE") {
  //     return (
  //         <Overview collaborator={data} />
  //     )
  // }

  // return (
  //     <FormInfoCollab data={data} onRegister={hanldeRegisterAff} />
  // )
}

export default CollaboratorOverview
