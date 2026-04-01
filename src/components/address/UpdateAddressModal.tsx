import React, { useEffect, useState } from 'react'
import { deleteAddress, getAddress, updateAddress } from '@/actions/common'
import { getProfile } from '@/redux/store/slices/auth/auth.action'
import { AppDispatch, RootState } from '@/redux/store/store'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, X } from 'lucide-react'
import { Button } from 'react-day-picker'
import { useDispatch, useSelector } from 'react-redux'

import { saveAddressToStorage } from '@/lib/helper'

import { showCustomToast } from '../toast/CustomToast'
import AddressCard from './AddressCard'
import AddressModal from './AddressModal'
import DeleteModal from '../modal/deleteModal'

interface Props {
  isOpen: boolean
  onClose: () => void
}

const UpdateAddressModal = ({ isOpen, onClose }: Props) => {
  const dispatch = useDispatch<AppDispatch>()
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [addressList, setAddressList] = useState([])
  const user = useSelector((state: RootState) => state.auth.user)
  const [openAddressModal, setOpenAddressModal] = useState(false)
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(null)

  useEffect(() => {
    if (!user) return
    getAddress()
      .then((res) => {
        setAddressList(res.data)
      })
      .catch((err) => {
        console.log(err)
      })
  }, [user])

  console.log('===>addressList', addressList)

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
      setAddressList((prev) =>
        prev.filter((address) => address.id !== selectedAddressId)
      )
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

  const handleSetDefaultAddress = async (id: number) => {
    try {
      const updatedAddresses = addressList.map((address) => ({
        ...address,
        isDefault: address.id === id,
      }))
      setAddressList(updatedAddresses)

      const res = await updateAddress(updatedAddresses)
      if (res.success) {
        saveAddressToStorage(
          updatedAddresses.find((address) => address.id === id)
        )
        dispatch(getProfile())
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
                <div className=" pt-5">
                  <h3 className="text-lg font-bold leading-none text-[#0A0A0A]">
                    Chọn địa chỉ nhận hàng của bạn
                  </h3>
                  <button onClick={onClose} className="absolute right-4 top-4">
                    <X size={24} />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto">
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
                        onEdit={(id) => console.log('Edit', id)}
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

      <AddressModal
        isOpen={openAddressModal}
        onClose={() => setOpenAddressModal(false)}
      />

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
