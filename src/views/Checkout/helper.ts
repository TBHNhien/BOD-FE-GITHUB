export type DeliveryTimeOption = {
  value: string;
  label: string;
};

const DELIVERY_TIME_STEP_MINUTES = 10;
const DELIVERY_TIME_DEFAULT_VALUE = '__default';

const parseTimeToMinutes = (time?: string | null) => {
    if(!time)
        return null
    const [hoursText, minutesText] = time.split(':');
    const hours = Number(hoursText);
    const minutes = Number(minutesText);

    if(Number.isNaN(hours) || Number.isNaN(minutes))
        return null;

    return hours * 60 + minutes;
}

const isCurrentTimeWithinStoreRange = (openTime?: string | null, closeTime?: string | null) => {
    const openMinutes = parseTimeToMinutes(openTime);
    const closeMinutes = parseTimeToMinutes(closeTime);

    if(openMinutes == null || closeMinutes == null || closeMinutes < openMinutes) 
        return false
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    return currentMinutes >= openMinutes && currentMinutes <= closeMinutes
}

const formatMinutesToLabel = (total: number) => {
    const hours = Math.floor(total / 60);
    const minutes = total % 60;

    return `${hours}h ${minutes}p`
}

const buildExpectedDeliveredTime = (deliveryTime?: string | null, nextDay: boolean = false) => {
    if(!deliveryTime)
        return null;

    const [hoursText, minutesText] = deliveryTime.split(':');
    const hours = Number(hoursText);
    const minutes = Number(minutesText);
    if(Number.isNaN(hours) || Number.isNaN(minutes))
        return null;

    const expectedDate = new Date();
    if(nextDay)
        expectedDate.setDate(expectedDate.getDate() + 1);

    expectedDate.setHours(hours, minutes, 0, 0);
    return expectedDate.toISOString();    
}

const buildDeliveryTimeOptions = (openTime?: string | null, closeTime?: string | null): DeliveryTimeOption[] => {
    const openMinutes = parseTimeToMinutes(openTime);
    const closeminutes = parseTimeToMinutes(closeTime);
    
    if(openMinutes == null || closeminutes == null || closeminutes < openMinutes)
        return [];

    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const storeIsOpenNow = isCurrentTimeWithinStoreRange(openTime, closeTime);
    const startMinutes = storeIsOpenNow ? Math.max(currentMinutes, openMinutes) : openMinutes;
    const options: DeliveryTimeOption[] = [];
    let minutes = 0;
    for(minutes = startMinutes; minutes <= closeminutes; minutes += DELIVERY_TIME_STEP_MINUTES){
        options.push({
            value: `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`,
            label: formatMinutesToLabel(minutes)
        })
    }

    return options;
}

export {
    buildExpectedDeliveredTime,
    buildDeliveryTimeOptions,
    isCurrentTimeWithinStoreRange,
    DELIVERY_TIME_DEFAULT_VALUE
}
