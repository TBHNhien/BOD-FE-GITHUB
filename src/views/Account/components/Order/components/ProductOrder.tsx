'use client';

import React, { useMemo } from 'react';
import { Item } from '@/interface/order';
import ProductItem from '@/views/CartPage/components/ProductItem';
import PromotionGroupItem from '@/views/CartPage/components/PromotionGroupItem';
import { groupCartItemsByPromotion } from '@/views/CartPage/cartItem.helper';
import { mapOrderItemToCartProduct } from './orderProduct.helper';

interface Props {
  items: Item[];
}

const ProductOrder = ({ items }: Props) => {
    const cartProducts = useMemo(() => {
        return items.map(mapOrderItemToCartProduct);
    }, [items]);

    const groupedItems = useMemo(() => {
        return groupCartItemsByPromotion(cartProducts);
    }, [cartProducts]);

    return (
        <div className="w-full flex flex-col gap-5 p-4">
            {groupedItems.map((entry) => {
                if (entry.type === 'promotion') {
                    return (
                        <PromotionGroupItem
                            key={entry.key}
                            items={entry.items}
                            showDelete={false}
                            showQuantity={false}
                            isCheckoutPage
                        />
                    );
                }

                return (
                    <ProductItem
                        key={entry.key}
                        item={entry.item}
                        showDelete={false}
                        showQuantity={false}
                        isCheckoutPage
                    />
                );
            })}
        </div>
    );
};

export default ProductOrder;