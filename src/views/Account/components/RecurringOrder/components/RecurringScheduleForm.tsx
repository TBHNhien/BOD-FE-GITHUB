import { Info } from 'lucide-react'
import { UseFormReturn } from 'react-hook-form'

import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { MultiSelectShad } from '@/components/ui/multi-select'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

import { getFormattedPreview } from '../helper'
import { InformationRecurringOrderFormValues } from '../schema'
import { DayEnum, FrequencyEnum } from '../type'
import { User } from '@/interface/auth'
import { useSelector } from 'react-redux'
import { RootState } from '@/redux/store/store'

interface RecurringScheduleFormProps {
  form: UseFormReturn<InformationRecurringOrderFormValues>
}

const RecurringScheduleForm = ({ form }: RecurringScheduleFormProps) => {
  const user: User = useSelector((state: RootState) => state.auth.user);
  const interval = form.watch('interval')
  const frequency = form.watch('frequency')
  const theseDays = form.watch('theseDays') || []
  const theseHours = form.watch('theseHours')
  const theseMinutes = form.watch('theseMinutes')
  const note = form.watch('note')

  console.log('form:', form.getValues())

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <FormField
          control={form.control}
          name="interval"
          render={({ field }) => (
            <FormItem>
              <label className="block h-[14px] text-sm font-medium leading-[14px]">
                Chu kỳ<span className="text-[#DC2626]">*</span>
              </label>
              <FormControl>
                <Input
                  {...field}
                  type="number"
                  min={1}
                  value={field.value?.toString() ?? ''}
                  onKeyDown={(e) => {
                    if (e.key === '-' || e.key === 'e') {
                      e.preventDefault()
                    }
                  }}
                  onChange={(e) => {
                    const valStr = e.target.value
                    if (!valStr) {
                      field.onChange('')
                    } else {
                      const val = parseInt(valStr, 10)
                      field.onChange(isNaN(val) ? '' : val)
                    }
                    form.clearErrors('interval')
                  }}
                  placeholder="Nhập chu kỳ lặp lại (VD: 1, 2, 3...)"
                  className="h-10 rounded-[8px] border-[#E5E5E5] text-[#0A0A0A] placeholder:text-[#737373] focus-visible:border-[#EB5E25] focus-visible:ring-[#EB5E25]"
                />
              </FormControl>
              <FormMessage className="font-normal leading-5 text-[#DC2626]" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="frequency"
          render={({ field }) => (
            <FormItem>
              <label className="block h-[14px] text-sm font-medium leading-[14px]">
                Tần suất<span className="text-[#DC2626]">*</span>
              </label>
              <Select
                onValueChange={(value) => {
                  field.onChange(value)
                  form.clearErrors('frequency')
                  if (value === FrequencyEnum.Daily) {
                    form.setValue('theseDays', [
                      DayEnum.MONDAY,
                      DayEnum.TUESDAY,
                      DayEnum.WEDNESDAY,
                      DayEnum.THURSDAY,
                      DayEnum.FRIDAY,
                      DayEnum.SATURDAY,
                      DayEnum.SUNDAY,
                    ], { shouldValidate: true })
                  } else {
                    form.setValue('theseDays', [], { shouldValidate: true })
                  }
                }}
                value={field.value}
              >
                <FormControl>
                  <SelectTrigger className="h-10 rounded-[8px] border-[#E5E5E5] bg-white focus:ring-[#EB5E25]">
                    <SelectValue placeholder="Chọn tần suất" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="rounded-[8px] border-[#E5E5E5] bg-white shadow-md">
                  <SelectItem
                    value={FrequencyEnum.Daily}
                    className="focus:bg-[#EB5E25]/10 focus:text-[#EB5E25]"
                  >
                    Theo ngày
                  </SelectItem>
                  <SelectItem
                    value={FrequencyEnum.Weekly}
                    className="focus:bg-[#EB5E25]/10 focus:text-[#EB5E25]"
                  >
                    Theo tuần
                  </SelectItem>
                  <SelectItem
                    value={FrequencyEnum.Monthly}
                    className="focus:bg-[#EB5E25]/10 focus:text-[#EB5E25]"
                  >
                    Theo tháng
                  </SelectItem>
                </SelectContent>
              </Select>
              <FormMessage className="font-normal leading-5 text-[#DC2626]" />
            </FormItem>
          )}
        />
      </div>
      <FormField
        control={form.control}
        name="timeZone"
        render={({ field }) => (
          <FormItem>
            <label className="block h-[14px] text-sm font-medium leading-[14px]">
              Múi giờ
            </label>
            <FormControl>
              <Input
                {...field}
                value="(UTC+07:00) Bangkok, Hanoi, Jakarta"
                readOnly
                disabled
                className="bg-gray-100 text-[#737373]"
              />
            </FormControl>
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="theseDays"
        render={({ field }) => (
          <FormItem>
            <label className="block h-[14px] text-sm font-medium leading-[14px]">
              Vào các ngày<span className="text-[#DC2626]">*</span>
            </label>
            <FormControl>
              {frequency === FrequencyEnum.Monthly ? (
                <MultiSelectShad
                  key={frequency}
                  options={Array.from({ length: 31 }, (_, i) => ({
                    label: `Ngày ${i + 1}`,
                    value: (i + 1).toString(),
                  }))}
                  onValueChange={(val) => {
                    field.onChange(val)
                    if (val && val.length > 0) form.clearErrors('theseDays')
                  }}
                  defaultValue={field.value}
                  placeholder="Chọn ngày"
                  className=""
                />
              ) : (
                <ToggleGroup
                  type="multiple"
                  value={field.value}
                  onValueChange={(val) => {
                    field.onChange(val)
                    if (val && val.length > 0) form.clearErrors('theseDays')
                  }}
                  className="flex flex-wrap items-center justify-start gap-2"
                >
                  {[
                    { label: 'Thứ hai', value: DayEnum.MONDAY },
                    { label: 'Thứ ba', value: DayEnum.TUESDAY },
                    { label: 'Thứ tư', value: DayEnum.WEDNESDAY },
                    { label: 'Thứ năm', value: DayEnum.THURSDAY },
                    { label: 'Thứ sáu', value: DayEnum.FRIDAY },
                    { label: 'Thứ bảy', value: DayEnum.SATURDAY },
                    { label: 'Chủ nhật', value: DayEnum.SUNDAY },
                  ].map((day) => (
                    <ToggleGroupItem
                      key={day.value}
                      value={day.value}
                      variant="outline"
                      className="h-10 px-3 font-normal hover:border-[#EB5E25] hover:bg-transparent hover:text-[#EB5E25] data-[state=on]:border-[#EB5E25] data-[state=on]:bg-[#EB5E25]/10 data-[state=on]:text-[#EB5E25]"
                    >
                      {day.label}
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              )}
            </FormControl>
            <FormMessage className="font-normal leading-5 text-[#DC2626]" />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="theseHours"
        render={({ field }) => (
          <FormItem>
            <label className="block h-[14px] text-sm font-medium leading-[14px]">
              Vào giờ<span className="text-[#DC2626]">*</span>
            </label>
            <Select
              onValueChange={(val) => {
                field.onChange(Number(val))
                form.clearErrors('theseHours')
              }}
              value={field.value?.toString()}
            >
              <FormControl>
                <SelectTrigger className="h-10 rounded-[8px] border-[#E5E5E5] bg-white focus:ring-[#EB5E25]">
                  <SelectValue placeholder="Chọn giờ" />
                </SelectTrigger>
              </FormControl>
              <SelectContent className="max-h-[200px] max-w-[200px] rounded-[8px] border-[#E5E5E5] bg-white shadow-md">
                {Array.from({ length: 24 }, (_, i) => (
                  <SelectItem
                    key={i}
                    value={i.toString()}
                    className="focus:bg-[#EB5E25]/10 focus:text-[#EB5E25]"
                  >
                    {i.toString()}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage className="font-normal leading-5 text-[#DC2626]" />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="theseMinutes"
        render={({ field }) => (
          <FormItem>
            <label className="block h-[14px] text-sm font-medium leading-[14px]">
              Vào phút<span className="text-[#DC2626]">*</span>
            </label>
            <FormControl>
              <Input
                {...field}
                type="number"
                min={0}
                max={59}
                value={field.value?.toString() ?? ''}
                onKeyDown={(e) => {
                  if (e.key === '-' || e.key === 'e') {
                    e.preventDefault()
                  }
                }}
                onChange={(e) => {
                  const valStr = e.target.value
                  if (valStr === '') {
                    field.onChange(0)
                  } else {
                    const val = parseInt(valStr, 10)
                    field.onChange(isNaN(val) ? 0 : val > 59 ? 59 : val)
                  }
                  form.clearErrors('theseMinutes')
                }}
                className="h-10 rounded-[8px] border-[#E5E5E5] text-[#0A0A0A] placeholder:text-[#737373] focus-visible:border-[#EB5E25] focus-visible:ring-[#EB5E25]"
              />
            </FormControl>
            <FormMessage className="font-normal leading-5 text-[#DC2626]" />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="note"
        render={({ field }) => (
          <FormItem>
            <label className="block h-[14px] text-sm font-medium leading-[14px]">
              Ghi chú
            </label>
            <FormControl>
              <Textarea
                {...field}
                placeholder="Nhập ghi chú"
                className="min-h-[100px] rounded-[8px] border-[#E5E5E5] text-[#0A0A0A] placeholder:text-[#737373] focus-visible:border-[#EB5E25] focus-visible:ring-1 focus-visible:ring-[#EB5E25] focus-visible:ring-offset-0"
              />
            </FormControl>
            <FormMessage className="font-normal leading-5 text-[#DC2626]" />
          </FormItem>
        )}
      />

      <div className="flex items-center gap-2 rounded-[8px] border border-[#FFEDD5] bg-[#FFF8F5] p-3">
        <Info className="mt-0.5 shrink-0 text-[#EB5E25]" size={16} />
        <p className="text-sm font-medium leading-relaxed text-[#404040]">
          {getFormattedPreview({
            interval,
            frequency,
            theseDays,
            theseHours,
            theseMinutes,
          })}
        </p>
      </div>
    </div>
  )
}

export default RecurringScheduleForm
