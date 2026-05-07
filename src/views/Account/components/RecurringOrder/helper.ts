import { DayEnum, dayMap, dayOrder, FrequencyEnum } from './type'

export interface Preview {
  interval?: number | string
  frequency?: string
  theseDays?: string[]
  theseHours?: number | null
  theseMinutes?: number | null
}

export const formatScheduleDays = (days: string[], frequency: string): string => {
  if (frequency === FrequencyEnum.Monthly) {
    return [...days]
      .sort((a, b) => Number(a) - Number(b))
      .map(d => `ngày ${d}`)
      .join(', ')
  }
  return [...days]
    .sort((a, b) => dayOrder.indexOf(a as DayEnum) - dayOrder.indexOf(b as DayEnum))
    .map(day => dayMap[day])
    .join(', ')
}

export const getFormattedPreview = ({
  interval,
  frequency,
  theseDays,
  theseHours,
  theseMinutes,
}: Preview) => {
  if (!interval || !frequency || !theseDays) {
    return 'Vui lòng cấu hình các tùy chọn bên trên để xem trước lịch trình'
  }

  let text = 'Đơn hàng của bạn sẽ được tự động tạo và giao'

  if (frequency === FrequencyEnum.Weekly) {
    const daysStr = theseDays.length > 0 ? formatScheduleDays(theseDays, frequency) : ''

    if (interval === 1 || !interval) {
      text += daysStr ? ` vào ${daysStr} hàng tuần` : ` hàng tuần`
    } else {
      text += daysStr
        ? ` vào ${daysStr} mỗi ${interval} tuần`
        : ` mỗi ${interval} tuần`
    }
  } else if (frequency === FrequencyEnum.Monthly) {
    if (interval === 1 || !interval) {
      text += ` hàng tháng`
    } else {
      text += ` mỗi ${interval} tháng`
    }
    if (theseDays.length > 0) {
      text += ` vào các ngày ${formatScheduleDays(theseDays, frequency)}`
    }
  } else if (frequency === FrequencyEnum.Daily) {
    if (interval === 1 || !interval) {
      text += ` hàng ngày`
    } else {
      text += ` mỗi ${interval} ngày`
    }
  }

  if (theseHours != null) {
    const min = (theseMinutes ?? 0).toString().padStart(2, '0')
    text += `, lúc ${theseHours.toString().padStart(2, '0')}:${min}`
  }

  return text
}
