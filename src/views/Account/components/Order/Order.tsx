'use client';

import { useSearchParams } from 'next/navigation';
import OrderDetail from './components/OrderDetail';
import OrderList from './components/OrderList';


const Order = () => {
    const searchParams = useSearchParams();
    const orderCode = searchParams.get('orderCode');

    if (orderCode) {
        return <OrderDetail orderCode={orderCode} />;
    }

    return <OrderList />;
};

export default Order;