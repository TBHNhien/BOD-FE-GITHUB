'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store'
import { Plus } from 'lucide-react'
import Breadcrumb from '@/components/layout/breadcrumb'
import { ConfirmDialog } from '@/components/modal/confirmModal'
import AddressCard from './components/AddressCard'
import { deliveryAddresses } from '@/constants/data'

const DeliveryAddress = () => {
  const setCrumb = useBreadcrumbStore((state) => state.setCrumb)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)

  useEffect(() => {
    setCrumb({
      name: 'Tài khoản',
      pathname: '/account',
      childName: 'Địa chỉ nhận hàng',
    })
  }, [setCrumb])


  const handleDeleteClick = (id: number) => {
    setDeleteModalOpen(true)
  }

  const handleConfirmDelete = () => {
    setDeleteModalOpen(false)
  }

  const handleCancelDelete = () => {
    setDeleteModalOpen(false)
  }

  return (
    <div className="w-full bg-[#FFF8F5] p-4">
      <div className="container-page flex flex-col gap-3 !px-0">
        <Breadcrumb />
        <div className="flex w-full gap-6">
          <div className="hidden h-[580px] w-[256px] rounded-lg border border-red-800 p-4 md:block"></div>

          <div className="flex h-fit flex-1 flex-col rounded-md bg-white">
            <div className="flex items-center justify-between p-4">
              <h2 className="font-nunito text-sm font-bold leading-5 text-[#0A0A0A] md:text-base md:leading-6 ">
                Sổ địa chỉ nhận hàng
              </h2>
            </div>

            <hr className="h-[1px] w-full bg-[#E5E5E5]" />

            <div className="flex flex-col gap-6 p-4">
              <button className="flex h-10 w-full items-center justify-center gap-2 self-end rounded-lg bg-[#EB5E25] px-4 py-2 font-nunito text-xs font-medium text-white transition-opacity hover:opacity-90 md:h-10 md:w-fit md:px-4 md:text-sm">
                <Plus size={16} />
                Thêm địa chỉ mới
              </button>
              {deliveryAddresses.length > 0 ? (
                <div className="flex flex-col gap-4">
                  {deliveryAddresses.map((address) => (
                    <AddressCard
                      key={address.id}
                      id={address.id}
                      name={address.name}
                      phone={address.phone}
                      address={address.address}
                      tags={address.tags as any}
                      onEdit={(id) => console.log('Edit', id)}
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
        </div>
      </div>

      <ConfirmDialog
        open={deleteModalOpen}
        title="Xác nhận xoá địa chỉ?"
        content="Bạn có chắc chắn muốn xoá địa chỉ này không?"
        okText="Đồng ý"
        cancelText="Huỷ"
        onOk={handleConfirmDelete}
        onClose={handleCancelDelete}
        okButtonProps={{
          style: {
            backgroundColor: '#EB5E25',
            color: 'white',
            borderRadius: '8px',
          },
        }}
        cancelButtonProps={{
          style: {
            backgroundColor: '#F4F4F5',
            color: '#0A0A0A',
            border: 'none',
            borderRadius: '8px',
          },
        }}
      />
    </div>
  )
}
export default DeliveryAddress
