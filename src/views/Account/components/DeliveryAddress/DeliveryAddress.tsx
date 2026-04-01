import { useEffect, useState } from 'react'
import Image from 'next/image'
import { deleteAddress, getAddress } from '@/actions/common'
import { appImages } from '@/constants/appInfo'
import { AppDispatch, RootState } from '@/redux/store/store'
import { Plus } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'

import AddressCard from '@/components/address/AddressCard'
import AddressModal from '@/components/address/AddressModal'
import { ConfirmDialog } from '@/components/modal/confirmModal'
import DeleteModal from '@/components/modal/deleteModal'
import { showCustomToast } from '@/components/toast/CustomToast'

const DeliveryAddress = () => {
  const dispatch = useDispatch<AppDispatch>()
  const user = useSelector((state: RootState) => state.auth.user)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [addressList, setAddressList] = useState([])
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(
    null
  )
  const [openAddressModal, setOpenAddressModal] = useState(false)
  const [editingAddress, setEditingAddress] = useState(null)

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
    setSelectedAddressId(null)
  }

  return (
    <div className="flex flex-col items-center rounded-md bg-white shadow-sm">
      <div className="flex w-full p-4">
        <h2 className="font-nunito text-sm font-bold leading-5 text-[#0A0A0A] md:text-base md:leading-6">
          Sổ địa chỉ nhận hàng
        </h2>
      </div>

      <hr className="h-[1px] w-full bg-[#E5E5E5]" />

      <div className="flex w-full flex-col gap-6 p-4">
        <button
          onClick={() => setOpenAddressModal(true)}
          className="flex h-10 w-full items-center justify-center gap-2 self-end rounded-lg bg-[#EB5E25] px-4 py-2 font-nunito text-xs font-medium text-white transition-opacity hover:opacity-90 md:h-10 md:w-fit md:px-4 md:text-sm"
        >
          <Plus size={16} />
          Thêm địa chỉ mới
        </button>
        {addressList.length > 0 ? (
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
                onEdit={() => {
                  // const address = addressList.find((a) => a.id === id)
                  setEditingAddress(address)
                  setOpenAddressModal(true)
                }}
                onDelete={handleDeleteClick}
                // onSetDefault={handleSetDefaultAddress}
              />
            ))}
          </div>
        ) : (
          <div className="flex min-h-[500px] w-full flex-col items-center justify-center gap-4 p-4">
            <Image
              src={appImages.address}
              alt="No addresses"
              className="h-[120px] w-[120px] object-contain"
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

      <AddressModal
        isOpen={openAddressModal}
        onClose={() => {
          setOpenAddressModal(false)
          setEditingAddress(null)
        }}
        editingAddress={editingAddress}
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
    </div>
  )
}
export default DeliveryAddress
