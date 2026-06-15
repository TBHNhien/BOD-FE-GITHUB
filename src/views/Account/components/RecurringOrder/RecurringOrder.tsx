'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { getProductDetail, getProductListSlug } from '@/actions/product'
import { appImages } from '@/constants/appInfo'
import { ProductDetailInterface, ProductInterface } from '@/interface/product'
import { Plus } from 'lucide-react'
import { useDebounce } from '@/hook/useDebounce'

import CreateRecurringOrderModal from './components/CreateRecurringOrderModal'
import Transport from '@/components/transport/Transport'
import { CreateRecurringOrderFormValues, RecurringItemInterface, TaxInfo } from './type'
import DeleteModal from '@/components/modal/deleteModal'
import { InformationRecurringOrderFormValues } from './schema'
import { PaymentMethodItem, TransportItem } from '@/interface/cart'
import { getDeliveryMethods, getDeliveryMethodsCalculateFee, getPayments, getStores } from '@/actions/common'
import RecurringOrderList from './components/RecurringOrderList'
import { useSearchParams } from 'next/navigation'
import RecurringOrderDetail from './components/RecurringOrderDetail'

import { showCustomToast } from '@/components/toast/CustomToast'
import { usePhoneConfirmed } from '@/hook/usePhoneConfirmed'
import { createRecurringOrder, getTaxInfo } from './services/recurringOrder.service'
import VerifyPhoneModal from '@/components/auth/VerifyPhoneModal'
import { useDispatch } from 'react-redux'
import { openLogin, openVerifyPhone } from '@/redux/store/slices/auth/authModal.reducer'

const RecurringOrders = () => {
  const searchParams = useSearchParams();
  const dispatch = useDispatch()
  const isPhoneConfirmed = usePhoneConfirmed()
  const [isOpenCreateModal, setIsOpenCreateModal] = useState(false)
  const [loading, setLoading] = useState(false)
  const [loadingProducts, setLoadingProducts] = useState(false)
  const [productList, setProductList] = useState<ProductInterface[]>([])
  const [listItem, setListItem] = useState<RecurringItemInterface[]>([])
  const isFetchingRef = useRef(false)
  const PAGE_SIZE = 8
  const [currentPage, setCurrentPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [detailProduct, setDetailProduct] = useState<ProductDetailInterface | null>(null)
  const [slugProductViewing, setSlugProductViewing] = useState<string | null>(null)
  const [isCloseModal, setIsCloseModal] = useState(false)
  const [recurringInfo, setRecurringInfo] = useState<InformationRecurringOrderFormValues | null>(null)
  const [paymentData, setPaymentData] = useState<PaymentMethodItem[]>([]);
  const [transportData, setTransportData] = useState<TransportItem[]>([]);
  const [selectedPayment, setSelectedPayment] = useState('');
  const [selectedTransport, setSelectedTransport] = useState<TransportItem | null>(null);
  const [openTransport, setOpenTransport] = useState(false);
  const [deliveryMethods, setDeliveryMethods] = useState<TransportItem[]>([]);
  const [loadingCalculateFee, setLoadingCalculateFee] = useState(false);
  const [selectedStoreId, setSelectedStoreId] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [exceedLimitMessage, setExceedLimitMessage] = useState<string | null>(null);
  const orderId = searchParams.get('orderId');
  
  const [value, setValue] = useState('');
  const debouncedValue = useDebounce(value, 500);

  const handleChangeValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
    }
  };

  const fetchProducts = async (page: number) => {
    if (isFetchingRef.current) return
    isFetchingRef.current = true
    setLoadingProducts(true)

    try {
      const res = await getProductListSlug(page, PAGE_SIZE, undefined, undefined, undefined, undefined, undefined, 'Single')
      const items = res?.data?.items ?? []

      if (items.length < PAGE_SIZE) {
        setHasMore(false)
      }

      setProductList((prev) => {
        const merged = [...prev, ...items]
        return merged.filter(
          (item, index, self) =>
            index === self.findIndex((p) => p.id === item.id)
        )
      })
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoadingProducts(false)
      isFetchingRef.current = false
    }
  }

  useEffect(() => {
    if (isOpenCreateModal && productList.length === 0) {
      setLoadingProducts(true)
      const timer = setTimeout(() => {
        fetchProducts(1)
      }, 1500)
      
      return () => {
        clearTimeout(timer)
        if (!isFetchingRef.current) {
          setLoadingProducts(false)
        }
      }
    }
  }, [isOpenCreateModal, productList.length])

  useEffect(() => {
    const fetchProductDetail = async () => {
      if (slugProductViewing) {
        const res = await getProductDetail(slugProductViewing)
        setDetailProduct(res.data)
      }
    }

    fetchProductDetail()
  }, [slugProductViewing, productList])


  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [paymentRes, transportRes] = await Promise.all([
          getPayments(),
          getDeliveryMethods(),
        ]);

        const paymentMethods: PaymentMethodItem[] = paymentRes?.data || [];
        const deliveryMethods: TransportItem[] = transportRes?.data || [];

        setPaymentData(paymentMethods);
        setTransportData(deliveryMethods);

        const activeMethods = paymentMethods.filter((item) => item.isActive);
        const defaultMethod =
          activeMethods.find((item) => item.isDefault)?.code?.toLowerCase() ||
          activeMethods[0]?.code?.toLowerCase() ||
          '';

        setSelectedPayment(defaultMethod);
      } catch (error) {
        console.log(error);
        setPaymentData([]);
        setTransportData([]);
        setSelectedPayment('');
      }
    };

    fetchInitialData();
  }, []);

  const totalPrice = useMemo(() => {
    return listItem.reduce(
      (total, item) =>
        // total + (item.sellingPrice - item.discount) * item.quantity,
        total + (item.sellingPrice * item.quantity),
      0
    )
  }, [listItem])

  const handleOpenCreateModal = () => {
    if (!isPhoneConfirmed) {
      dispatch(openVerifyPhone())
      return
    }
    if (productList.length === 0) {
      setLoadingProducts(true)
    }
    setIsOpenCreateModal(true)
  }

  const handleLoadMore = () => {
    if (hasMore && !loadingProducts && productList.length > 0) {
      const nextPage = currentPage + 1
      setCurrentPage(nextPage)
      fetchProducts(nextPage)
    }
  }

  const handleQuantityChange = useCallback(
    (product: ProductInterface, quantity: number) => {
      setListItem((prev) => {
        const existingItemIndex = prev.findIndex(
          (item) => item.id === product.id
        )
        if (existingItemIndex >= 0) {
          if (quantity === 0) {
            return prev.filter((item) => item.id !== product.id)
          }
          const newItems = [...prev]
          newItems[existingItemIndex].quantity = quantity
          return newItems
        } else if (quantity > 0) {
          return [...prev, { ...product, quantity }]
        }
        return prev
      })
    },
    []
  )

  const handleViewDetailProduct = (product: ProductInterface) => {
    setSlugProductViewing(product.slug)
  } 

  const handleBackDetailProduct = () => {
    setSlugProductViewing(null)
    setDetailProduct(null)
  }

  const handleAddProductDetailToList = (productDetail: ProductDetailInterface, quantity: number) => {
    const baseProduct = productList?.find((item) => item.id === productDetail.id);
    if (baseProduct) {
        handleQuantityChange(baseProduct, quantity);
    }
    handleBackDetailProduct();

  }

  const handleGetTaxInfo = async (taxCode: string) => {
    try {
      const res = await getTaxInfo(taxCode.trim())

      if (res?.success && res?.data) {
        return res.data
      }
    } catch (error) {
      showCustomToast({ message: 'Không tìm thấy thông tin mã số thuế của bạn. Vui lòng kiểm tra lại.', type: 'error' })
    }

    return null
  }

  const handleGetStoreInfo = useCallback(async ( lat: string, lng: string) => {
    try {
      const res = await getStores(lat, lng)
      if (res?.success && res?.data) {
        const storeId = res?.data?.items?.[0]?.id ?? null;

        return storeId
      }
    } catch (error) {
      showCustomToast({ message: 'Không tìm thấy thông tin cửa hàng.', type: 'error' })
    }
    return null
  }, [])

  const calculateDeliveryFee = useCallback(async (location: {
    lat: string
    long: string
    fullAddress: string
  }) => {
    if (!location?.lat || !location?.long || !location?.fullAddress) return
    if (!listItem.length) return

    try {
      setLoadingCalculateFee(true)

      const storeId = await handleGetStoreInfo(location.lat, location.long)

      if (!storeId) {
        setSelectedStoreId(null)
        setDeliveryMethods([])
        setSelectedTransport(null)
        showCustomToast({
          message: 'Không tìm thấy cửa hàng phù hợp với địa chỉ đã chọn.',
          type: 'error',
        })
        return
      }

      setSelectedStoreId(storeId)

      const res = await getDeliveryMethodsCalculateFee({
        address: location.fullAddress,
        basketId: null,
        items: listItem.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
        })),
        latitude: location.lat,
        longitude: location.long,
        storeId,
      })

      if (res?.success && res?.data) {
        const methods = res.data
        setDeliveryMethods(methods)

        const defaultTransport =
          methods.find((item: any) => item.isDefault) ||
          methods[0] ||
          null

        setSelectedTransport(defaultTransport)
        if (defaultTransport.exceedLimit) {
          setExceedLimitMessage('Đơn hàng cồng kềnh/quá tải (tối đa 30kg, 50x40x50cm). Phí vận chuyển sẽ được thỏa thuận sau.')
        } else {
          setExceedLimitMessage(null)
        }
      } else {
        setSelectedStoreId(null)
        setDeliveryMethods([])
        setSelectedTransport(null)
        showCustomToast({
          message: res?.message || 'Không thể tính phí vận chuyển. Vui lòng thử lại.',
          type: 'error',
        })
      }
    } catch (error) {
      setSelectedStoreId(null)
      setDeliveryMethods([])
      setSelectedTransport(null)
      showCustomToast({
        message: 'Không thể tính phí vận chuyển. Vui lòng thử lại.',
        type: 'error',
      })
      console.error('Error calculating delivery fee:', error)
    } finally {
      setLoadingCalculateFee(false)
    }
  }, [listItem, handleGetStoreInfo])

  const handleSelectTransport = (item: TransportItem) => {
    const matched = deliveryMethods.find((m) => m.code === item.code);
    const transportWithFee = matched ? { ...item, fee: matched.fee } : { ...item, fee: 0 };
    setSelectedTransport(transportWithFee);
    setOpenTransport(false);
  };

  const resetModalData = () => {
    setListItem([])
    setRecurringInfo(null)
    setProductList([])
    setCurrentPage(1)
    setHasMore(true)
    handleBackDetailProduct()
    setSelectedTransport(null)
    setOpenTransport(false)
    setDeliveryMethods([])
    setLoadingCalculateFee(false)
    setSelectedStoreId(null)
    setExceedLimitMessage(null)
    handleBackDetailProduct()
  }

  const handleCloseModal = (shouldConfirm?: boolean) => {
    if (shouldConfirm) {
      setIsCloseModal(true)
    } else {
      setIsOpenCreateModal(false)
      resetModalData()
    }
  }

  const handleSubmitOrder = async (value: CreateRecurringOrderFormValues) => {

    try {
      setIsSubmitting(true)
      const res = await createRecurringOrder(value)
      
      if(res.success){
        showCustomToast({ message: 'Đơn hàng đã được tạo thành công!', type: 'success' })
        setIsOpenCreateModal(false)
        resetModalData()
        setRefreshKey(prev => prev + 1)
      } else {
        showCustomToast({ message: res.message || 'Đơn hàng đã được tạo thất bại!', type: 'error' })
      }
    } catch (error) {
      showCustomToast({ message: 'Đơn hàng đã được tạo thất bại!' , type: 'error' })
    } finally {
      setIsSubmitting(false)
    }
  }



  if (orderId) {
    return <RecurringOrderDetail selectedTransport={selectedTransport} />;
  }

  return (
    <>
      <div className="flex flex-col  rounded-md bg-white">
        <div className="md:h-[52px] gap-2 flex flex-col md:flex-row md:justify-between md:items-center border-b border-[#E5E5E5] p-4">
          <h3 className="text-base font-bold text-[#0A0A0A]">Đơn hàng định kỳ</h3>
          <div className="h-[40px] w-full md:w-[298px] rounded-[8px] border border-[#E5E5E5] px-3 flex items-center bg-white transition-all focus-within:border-[#EB5E25] focus-within:ring-[3px] focus-within:ring-[#FDDDC9] md:rounded-[8px]">
            <Image src={appImages.iconSearch} alt="search" className="w-4 h-4 opacity-60" />
            <input
              type="text"
              value={value}
              onChange={handleChangeValue}
              onKeyDown={handleKeyDown}
              placeholder="Tìm kiếm bằng mã đơn hàng"
              className="flex-1 min-w-0 ml-2 outline-none bg-transparent text-sm placeholder:text-[#737373] text-[#0A0A0A] leading-5"
            />
          </div>
        </div>

        <hr className="h-[1px] w-full bg-[#E5E5E5]" />

        <div className="flex w-full flex-col gap-6 p-4">
          <button
            onClick={handleOpenCreateModal}
            className="flex md:h-10 h-8 w-full items-center justify-center gap-2 self-end rounded-lg bg-[#EB5E25] px-4 py-2 font-nunito text-xs font-medium text-white transition-opacity hover:opacity-90 md:w-fit md:text-sm"
          >
            <Plus size={16} />
            Thêm đơn hàng mới
          </button>
        </div>
        {loading ? null : (
          <RecurringOrderList searchCode={debouncedValue} refreshKey={refreshKey} />
          // <div className="flex min-h-[500px] w-full flex-col items-center justify-center gap-4 p-4">
          //   <Image
          //     src={appImages.myOrderEmpty}
          //     alt="No orders"
          //     className="h-[120px] w-[120px] object-contain"
          //     width={120}
          //     height={120}
          //   />
          //   <div className="flex flex-col items-center justify-center text-center">
          //     <p className="font-nunito text-base font-normal leading-6 text-[#0A0A0A]">
          //       Chưa có đơn hàng định kỳ
          //     </p>
          //   </div>
          // </div>
        )}
      </div>

      {isOpenCreateModal && (
        <CreateRecurringOrderModal
          title={detailProduct ? "Chi tiết sản phẩm" : "Tạo đơn hàng định kỳ mới"}
          isOpen={isOpenCreateModal}
          productList={productList}
          selectedListItem={listItem}
          loadingProducts={loadingProducts}
          isSubmitting={isSubmitting}
          totalPrice={totalPrice}
          onClose={handleCloseModal}
          onLoadMoreProducts={handleLoadMore}
          hasMore={hasMore}
          onChangeQuantity={handleQuantityChange}
          onViewDetailProduct={handleViewDetailProduct}
          detailProduct={detailProduct}
          onBackDetailProduct={handleBackDetailProduct}
          onAddToList={handleAddProductDetailToList}
          recurringInfo={recurringInfo}
          onChangeRecurringInfo={setRecurringInfo}
          paymentData={paymentData}
          selectedPayment={selectedPayment}
          onChangeSelectedPayment={setSelectedPayment}
          selectedTransport={selectedTransport}
          onChangeSelectedTransport={setSelectedTransport}
          onSubmitOrder={handleSubmitOrder}
          onGetTaxInfo={handleGetTaxInfo}
          deliveryMethods={deliveryMethods}
          onChangeDeliveryMethods={setDeliveryMethods}
          loadingCalculateFee={loadingCalculateFee}
          onChangeLoadingCalculateFee={setLoadingCalculateFee}
          openTransport={openTransport}
          setOpenTransport={setOpenTransport}
          selectedStoreId={selectedStoreId}
          onChangeSelectedStoreId={setSelectedStoreId}
          onCalculateDeliveryFee={calculateDeliveryFee}
          exceedLimitMessage={exceedLimitMessage}
        />
      )}
      {isCloseModal && (
        <DeleteModal 
          isOpen={isCloseModal}
          title="Xác nhận đóng đơn hàng?"
          description="Bạn có chắc chắn muốn đóng đơn hàng này không? Hành động này sẽ không thể hoàn tác."
          textConfirm="Đồng ý"
          textCancel="Hủy"
          onClose={() => setIsCloseModal(false)}
          onConfirm={() => {
            setIsCloseModal(false)
            setIsOpenCreateModal(false)
            resetModalData()
          }}
        />
      )}
      <Transport
        isOpen={openTransport}
        methods={transportData}
        onClose={() => setOpenTransport(false)}
        selectedMethod={selectedTransport}
        onSelect={handleSelectTransport}
      />
    </>
  )
}

export default RecurringOrders
