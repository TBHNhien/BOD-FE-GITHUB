'use client'

import { deleteAddress, getAddress } from '@/actions/common'
import AddressCard from '@/components/address/AddressCard'
import AddressModal from '@/components/address/AddressModal'
import DeleteModal from '@/components/modal/deleteModal'
import { showCustomToast } from '@/components/toast/CustomToast'
import { appImages } from '@/constants/appInfo'
import { AppDispatch, RootState } from '@/redux/store/store'
import { fetchAddressList as fetchAddressListAction } from '@/redux/store/slices/address/address.action'
import { Plus } from 'lucide-react'
import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AddressItem } from './types'
import { usePhoneConfirmed } from '@/hook/usePhoneConfirmed'
import { openVerifyPhone } from '@/redux/store/slices/auth/authModal.reducer'

const DeliveryAddress = () => {
  const dispatch = useDispatch<AppDispatch>()
  const user = useSelector((state: RootState) => state.auth.user)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [openAddressModal, setOpenAddressModal] = useState(false)
  const addressList = useSelector((state: RootState) => state.address.addressList)
  const loading = useSelector((state: RootState) => state.address.loading)
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(null)
  const [editingAddress, setEditingAddress] = useState<AddressItem | null>(null)
  const isPhoneConfirmed = usePhoneConfirmed()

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

  const handleOpenCreateModal = () => {
    if (!isPhoneConfirmed) {
      dispatch(openVerifyPhone())
      return
    }
    setEditingAddress(null)
    setOpenAddressModal(true)
  }

  const handleOpenEditModal = (address: AddressItem) => {
    if (!isPhoneConfirmed) {
      dispatch(openVerifyPhone())
      return
    }
    setEditingAddress(address)
    setOpenAddressModal(true)
  }

  const handleCloseAddressModal = () => {
    setOpenAddressModal(false)
    setEditingAddress(null)
  }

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
    if (!selectedAddressId) return

    try {
      const res = await deleteAddress([selectedAddressId])

      if (res?.success) {
        dispatch(fetchAddressListAction())
        showCustomToast({
          message: 'Xoá địa chỉ thành công',
          type: 'success',
        })
      }
    } catch (error) {
      console.error('Delete address failed:', error)
      showCustomToast({
        message: 'Xoá địa chỉ thất bại',
        type: 'error',
      })
    } finally {
      setDeleteModalOpen(false)
      setSelectedAddressId(null)
    }
  }

  const handleCancelDelete = () => {
    setDeleteModalOpen(false)
    setSelectedAddressId(null)
  }
  return (
    <>
      <div className="flex flex-col items-center rounded-md bg-white shadow-sm">
        <div className="flex w-full p-4">
          <h2 className="font-nunito text-sm font-bold leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            Sổ địa chỉ nhận hàng
          </h2>
        </div>

        <hr className="h-[1px] w-full bg-[#E5E5E5]" />

        <div className="flex w-full flex-col gap-6 p-4">
          <button
            onClick={handleOpenCreateModal}
            className="flex h-8 sm:h-10 w-full items-center justify-center gap-2 self-end rounded-lg bg-[#EB5E25] px-4 py-2 font-nunito text-xs font-medium text-white transition-opacity hover:opacity-90 md:w-fit md:text-sm"
          >
            <Plus size={16} />
            Thêm địa chỉ mới
          </button>

          {loading ? (
            <div className="flex min-h-[300px] items-center justify-center">
              <p className="font-nunito text-sm text-[#737373]">
                Đang tải địa chỉ...
              </p>
            </div>
          ) : addressList.length > 0 ? (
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
                  onEdit={() => handleOpenEditModal(address)}
                  onDelete={handleDeleteClick}
                />
              ))}
            </div>
          ) : (
            <div className="flex min-h-[500px] w-full flex-col items-center justify-center gap-4 p-4">
              <Image
                src={appImages.address}
                alt="No addresses"
                className="h-[120px] w-[120px] object-contain"
                width={120}
                height={120}
              />
              <div className="flex flex-col items-center justify-center text-center">
                <p className="font-nunito text-base font-normal leading-6 text-[#0A0A0A]">
                  Chưa có địa chỉ
                </p>
                <p className="font-nunito text-sm leading-5 text-[#737373]">
                  Hãy thêm địa chỉ để mua hàng bạn nhé!
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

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

export default DeliveryAddress