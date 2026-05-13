import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useDebounce } from '@/hook/useDebounce'
import { useProvinces } from '@/hook/useProvinces'
import { useWards } from '@/hook/useWards'
import { SelectViewport } from '@radix-ui/react-select'
import { UseFormReturn } from 'react-hook-form'

import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import AddressMap from '@/components/address/AddressMap'

import { InformationRecurringOrderFormValues } from '../schema'

interface RecurringAddressFormProps {
  form: UseFormReturn<InformationRecurringOrderFormValues>
  selectedLocation: { lat: string; long: string; fullAddress: string } | null
  setSelectedLocation: (val: { lat: string; long: string; fullAddress: string } | null) => void
}

const RecurringAddressForm = ({ form, selectedLocation, setSelectedLocation }: RecurringAddressFormProps) => {
  const wardDropdownRef = useRef<HTMLDivElement | null>(null)
  const [selectedCityId, setSelectedCityId] = useState<number | null>(null)
  const [isWardOpen, setIsWardOpen] = useState(false)
  const [wardKeyword, setWardKeyword] = useState('')
  const [mapSearchValue, setMapSearchValue] = useState('')
  const { provinces, loadMore, loading } = useProvinces(true)
  const debouncedWardKeyword = useDebounce(wardKeyword, 300)
  const effectiveTargetWard = debouncedWardKeyword.trim() ? null : undefined
  const {
    wards,
    loadMore: loadMoreWard,
    loading: loadingWard,
    hasMore: hasMoreWard,
    isEmpty: isWardEmpty,
  } = useWards(selectedCityId, debouncedWardKeyword, effectiveTargetWard)

  const selectedWard = form.watch('ward')
  const currentCity = form.watch('city')

  useEffect(() => {
    if (currentCity && provinces.length > 0 && selectedCityId === null) {
      const city = provinces.find((p) => p.name === currentCity)
      if (city) {
        setSelectedCityId(city.id)
      }
    }
  }, [currentCity, provinces, selectedCityId])

  return (
    <div className="flex flex-col gap-3">
      <FormField
        control={form.control}
        name="city"
        render={({ field }) => (
          <FormItem>
            <label className="text-sm font-medium">
              Địa chỉ<span className="text-red-500">*</span>
            </label>

            <Select
              value={field.value}
              onValueChange={(value) => {
                const selectedProvince = provinces.find(
                  (item) => item.name === value
                )
                field.onChange(value)
                setSelectedCityId(selectedProvince?.id ?? null)
                form.setValue('ward', '')
                form.setValue('address', '')
                setMapSearchValue('')
                setWardKeyword('')
                setIsWardOpen(false)
                setSelectedLocation(null)
              }}
            >
              <FormControl>
                <SelectTrigger className="h-10 rounded-[8px] border-[#E5E5E5] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] !ring-0 ring-[#EB5E25] !ring-offset-0 data-[state=open]:!ring-1">
                  <SelectValue placeholder="Chọn tỉnh / thành" />
                </SelectTrigger>
              </FormControl>

              <SelectContent className="max-h-[260px]">
                <SelectViewport
                  className="max-h-[260px] overflow-y-auto"
                  onScroll={(e) => {
                    const target = e.currentTarget
                    const isNearBottom =
                      target.scrollTop + target.clientHeight >=
                      target.scrollHeight - 20

                    if (isNearBottom) {
                      loadMore()
                    }
                  }}
                >
                  {provinces.map((city) => (
                    <SelectItem
                      key={city.id}
                      value={city.name}
                      className="cursor-pointer focus:bg-[#FFF8F5] focus:text-[#0A0A0A]"
                    >
                      {city.name}
                    </SelectItem>
                  ))}

                  {loading && (
                    <div className="p-2 text-center text-sm text-gray-400">
                      Loading...
                    </div>
                  )}
                </SelectViewport>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="ward"
        render={({ field, fieldState }) => (
          <FormItem>
            <div className="relative" ref={wardDropdownRef}>
              <button
                type="button"
                disabled={!selectedCityId}
                onClick={() => {
                  if (!selectedCityId) return
                  setIsWardOpen((prev) => !prev)
                }}
                className={`text-[14px] h-10 w-full rounded-[8px] border px-3 text-left shadow-[0px_1px_2px_rgba(0,0,0,0.05)] ${
                  fieldState.error ? 'border-red-500' : 'border-[#E5E5E5]'
                } ${!selectedCityId ? 'bg-gray-100 text-gray-400' : 'bg-white text-[#0A0A0A]'}`}
              >
                {field.value || 'Chọn phường / xã'}
              </button>

              {selectedCityId && isWardOpen && (
                <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 rounded-[8px] border border-[#E5E5E5] bg-white shadow-lg">
                  <div className="border-b border-[#E5E5E5] p-2">
                    <Input
                      value={wardKeyword}
                      onChange={(e) => setWardKeyword(e.target.value)}
                      placeholder="Tìm phường / xã"
                      autoFocus
                      className="h-9 rounded-[8px] border-[#E5E5E5] focus-visible:ring-[#EB5E25]"
                    />
                  </div>

                  <div
                    className="max-h-[240px] overflow-y-auto"
                    onScroll={(e) => {
                      const target = e.currentTarget
                      const isNearBottom =
                        target.scrollTop + target.clientHeight >=
                        target.scrollHeight - 20

                      if (isNearBottom && hasMoreWard && !loadingWard) {
                        loadMoreWard()
                      }
                    }}
                  >
                    {isWardEmpty && !loadingWard ? (
                      <div className="p-3 text-sm text-gray-400">
                        Không tìm thấy phường / xã
                      </div>
                    ) : (
                      wards.map((w) => {
                        const isSelected = field.value === w.name

                        return (
                          <button
                            key={w.id}
                            type="button"
                            onClick={() => {
                              const currentWard = field.value
                              field.onChange(w.name)
                              setIsWardOpen(false)
                              setSelectedLocation(null)

                              if (currentWard !== w.name) {
                                form.setValue('address', '', {
                                  shouldDirty: true,
                                  shouldValidate: true,
                                })
                                form.clearErrors('address')
                              }
                            }}
                            className={`w-full px-3 py-2 text-left text-sm transition-colors ${
                              isSelected
                                ? 'bg-[#FFF8F5] text-[#EB5E25]'
                                : 'text-[#0A0A0A] hover:bg-[#FFF8F5]'
                            }`}
                          >
                            {w.name}
                          </button>
                        )
                      })
                    )}

                    {loadingWard && (
                      <div className="p-3 text-center text-sm text-gray-400">
                        Đang tải phường / xã...
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <FormMessage>{fieldState.error?.message}</FormMessage>
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="address"
        render={({ field, fieldState }) => (
          <FormItem>
            <FormControl>
              <div className="space-y-2">
                <div className="relative">
                  <div className="absolute left-3 top-1/2 z-20 -translate-y-1/2">
                    <Image
                      src={appImages.iconMapPinBlur}
                      alt="map-pin"
                      width={16}
                      height={16}
                    />
                  </div>
                  <Input
                    {...field}
                    onChange={(e) => {
                      field.onChange(e)
                      setMapSearchValue(e.target.value)
                      setSelectedLocation(null)
                      form.clearErrors('address')
                    }}
                    onBlur={() => {
                      field.onBlur()
                      const value = field.value?.trim()
                      if (value && !selectedLocation) {
                        form.setError('address', {
                          type: 'manual',
                          message: 'Vui lòng chọn địa chỉ từ danh sách gợi ý.',
                        })
                      }
                    }}
                    maxLength={255}
                    placeholder="Số nhà, tên đường..."
                    className={`h-10 rounded-[8px] pl-9 shadow-[0px_1px_2px_rgba(0,0,0,0.05)] focus-visible:ring-[#EB5E25]
                      ${fieldState.error ? 'border-red-500' : 'border-[#E5E5E5]'}`}
                  />
                </div>
                <FormMessage />
                <AddressMap
                  value={mapSearchValue}
                  province={form.watch('city')}
                  ward={form.watch('ward')}
                  height={300}
                  onSelect={({ lat, lng, fullAddress, province, ward }) => {
                    field.onChange(fullAddress)
                    setMapSearchValue(fullAddress)

                    setSelectedLocation({
                      lat: String(lat),
                      long: String(lng),
                      fullAddress,
                    })

                    if (province) {
                      const matchedProvince = provinces.find(
                        (item) =>
                          String(item.code) === String(province.id) ||
                          item.name.toLowerCase() === province.name?.toLowerCase() ||
                          item.name.toLowerCase() === province.fullName?.toLowerCase()
                      )

                      if (matchedProvince) {
                        form.setValue('city', matchedProvince.name, {
                          shouldDirty: true,
                          shouldValidate: true,
                        })
                        setSelectedCityId(matchedProvince.id)
                      }
                    }

                    if (ward) {

                      const matchedWard = wards.find(
                        (item) =>
                          String(item.code) === String(ward.id) ||
                          item.name.toLowerCase() === ward.name?.toLowerCase() ||
                          item.name.toLowerCase() === ward.fullName?.toLowerCase()
                      )

                      if (matchedWard) {
                        form.setValue('ward', matchedWard.name, {
                          shouldDirty: true,
                          shouldValidate: true,
                        })
                      } else {
                        const wardName = ward.name || ward.fullName || ''
                        form.setValue('ward', wardName, {
                          shouldDirty: true,
                          shouldValidate: true,
                        })
                      }
                    }
                    form.clearErrors(['city', 'ward', 'address'])
                  }}
                  onReverseInvalid={(message) => {
                    setSelectedLocation(null)
                    form.setError('address', {
                      type: 'manual',
                      message,
                    })
                  }}
                />
              </div>
            </FormControl>
          </FormItem>
        )}
      />
    </div>
  )
}

export default RecurringAddressForm
