import { CustomPagination } from '@/components/custom/CustomPagination';
import { CustomJumbotrom } from '../../components/CustomJumbotrom';
import { ProductGrid } from '@/shop/components/ProductGrid';
import { useProducts } from '@/shop/hooks/useProducts';
export const HomePage = () => {
    const { data } = useProducts();
    console.log(data);

    return (
        <>
            <CustomJumbotrom title='Todos los productos' />
            <ProductGrid products={data?.products || []}/>
            <CustomPagination totalPages={data?.pages || 0} />
        </>
    );
};

