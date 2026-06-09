import React, { useCallback, useEffect, useRef, useState } from 'react'
import { deleteAddress, getAddress, updateAddress } from '@/actions/common'
import { fetchAddressList as fetchAddressListAction } from '@/redux/store/slices/address/address.action'
import { setAddressList } from '@/redux/store/slices/address/addressSlice.reducer'
import { getProfile } from '@/redux/store/slices/auth/auth.action'
import { AppDispatch, RootState } from '@/redux/store/store'
import { AddressItem } from '@/views/Account/components/DeliveryAddress/types'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, X } from 'lucide-react'
import { Button } from 'react-day-picker'
import { useDispatch, useSelector } from 'react-redux'

import { saveAddressToStorage } from '@/lib/helper'

import DeleteModal from '../modal/deleteModal'
import { showCustomToast } from '../toast/CustomToast'
import AddressCard from './AddressCard'
import AddressModal from './AddressModal'

interface Props {
  isOpen: boolean
  onClose: () => void
}

const UpdateAddressModal = ({ isOpen, onClose }: Props) => {
  const dispatch = useDispatch<AppDispatch>()
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const addressList = useSelector(
    (state: RootState) => state.address.addressList
  )
  const user = useSelector((state: RootState) => state.auth.user)
  const [openAddressModal, setOpenAddressModal] = useState(false)
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(
    null
  )
  const [editingAddress, setEditingAddress] = useState<AddressItem | null>(null)
  const loading = useSelector((state: RootState) => state.address.loading)
  const fetchedUserIdRef = useRef<number | string | null>(null)
  const userCode = user?.code ?? null

  const fetchAddressList = useCallback(async () => {
    if (!userCode) return
    dispatch(fetchAddressListAction())
  }, [userCode, dispatch])

  useEffect(() => {
    if (!userCode) {
      fetchedUserIdRef.current = null
      return
    }
    if (fetchedUserIdRef.current === userCode) return

    fetchedUserIdRef.current = userCode
    fetchAddressList()
  }, [userCode, fetchAddressList])

  const handleDeleteClick = (id: number) => {
    const addressToDelete = addressList.find((address) => address.id === id)
    if (addressToDelete?.isDefault) {
      showCustomToast({
        message: 'Không thể xoá địa chỉ mặc định',
        type: 'error',
      })
      return
    }
    setSelectedAddressId(id)
    setDeleteModalOpen(true)
  }

  const handleConfirmDelete = async () => {
    console.log('payload', [selectedAddressId])

    const res = await deleteAddress([selectedAddressId])
    if (res.success) {
      dispatch(fetchAddressListAction())
      showCustomToast({ message: 'Xoá địa chỉ thành công', type: 'success' })
    }

    setDeleteModalOpen(false)
    setSelectedAddressId(null)
  }

  const handleCancelDelete = () => {
    setDeleteModalOpen(false)
  }

  const handleOpenAddAddressModal = () => {
    setOpenAddressModal(true)
    onClose()
  }

  const handleOpenEditModal = (address: AddressItem) => {
    setEditingAddress(address)
    setOpenAddressModal(true)
    onClose()
  }

  const handleSetDefaultAddress = async (id: number) => {
    try {
      const updatedAddresses = addressList.map((address) => ({
        ...address,
        isDefault: address.id === id,
      }))
      dispatch(setAddressList(updatedAddresses))

      const res = await updateAddress(updatedAddresses)
      if (res.success) {
        const selectedAddress = updatedAddresses.find((address) => address.id === id);     
        if (selectedAddress) {
          saveAddressToStorage(selectedAddress.fullAddress)
        }
        dispatch(getProfile())
        dispatch(fetchAddressListAction())
        showCustomToast({
          message: 'Cập nhật địa chỉ mặc định thành công',
          type: 'success',
        })
      }
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="bg-black/50 fixed inset-0 z-40 bg-[rgba(0,0,0,0.5)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
            />
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
               <div className="relative flex max-h-[90vh] w-full max-w-[450px] flex-col gap-4 overflow-hidden rounded-[10px] bg-white p-4 shadow-lg">
                {deleteModalOpen && (
                    <div
                      className="absolute inset-0 rounded-[8px] bg-[rgba(0,0,0,0.5)]"
                      aria-hidden
                    />
                  )}
                <div className="">
                  <h3 className="text-lg font-bold leading-none text-[#0A0A0A]">
                    Chọn địa chỉ nhận hàng của bạn
                  </h3>
                  <button onClick={onClose} className="absolute right-4 top-4 text-[#0A0A0A]">
                    <X size={16} />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  <div className="flex flex-col gap-4">
                    {addressList.map((address) => (
                      <AddressCard
                        key={address.id}
                        id={address.id}
                        name={address.customerName}
                        phone={address.phone}
                        address={address.fullAddress}
                        addressType={address.addressType}
                        isDefault={address.isDefault}
                        variant="compact"
                        onEdit={() => handleOpenEditModal(address)}
                        onDelete={handleDeleteClick}
                        onSetDefault={handleSetDefaultAddress}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <button
                    className="flex h-10 w-full items-center justify-center gap-2 self-end rounded-lg bg-[#EB5E25] px-4 py-2 font-nunito text-xs font-medium text-white transition-opacity hover:opacity-90 md:h-10 md:w-fit md:px-4 md:text-sm"
                    onClick={() => handleOpenAddAddressModal()}
                  >
                    <Plus size={16} />
                    Thêm địa chỉ mới
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {openAddressModal && (
        <AddressModal
          isOpen={openAddressModal}
          onClose={() => {
            setOpenAddressModal(false)
            setEditingAddress(null)
          }}
          editingAddress={editingAddress}
          addressList={addressList}
          onSuccess={fetchAddressList}
        />
      )}

      <DeleteModal
        isOpen={deleteModalOpen}
        title="Xác nhận xoá địa chỉ?"
        description="Bạn có chắc chắn muốn xoá địa chỉ này không?"
        textConfirm="Đồng ý"
        textCancel="Huỷ"
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
      />
    </>
  )
}

export default UpdateAddressModal
