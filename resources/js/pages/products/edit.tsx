import { Form, Head, router } from '@inertiajs/react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { ProductForm } from '@/components/toko-forms';
import { selectClass } from '@/lib/field-class';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import ProductStockController from '@/actions/App/Http/Controllers/ProductStockController';
import { dashboard } from '@/routes';
import { destroy } from '@/routes/products';
import type { Category, Product, Store } from '@/types';

export default function EditProduct({
    store,
    product,
    categories,
}: {
    store: Store;
    product: Product;
    categories: Category[];
}) {
    function remove() {
        if (confirm(`Hapus produk "${product.name}"?`)) {
            router.delete(
                destroy({ store: store.slug, product: product.slug }).url,
            );
        }
    }

    return (
        <>
            <Head title={`Edit ${product.name}`} />
            <div className="flex w-full max-w-7xl flex-col gap-6 p-4 md:p-8">
                <Heading title="Edit Produk" description={product.name} />
                <ProductForm
                    store={store}
                    product={product}
                    categories={categories}
                />

                <div className="max-w-xl rounded-lg border bg-card p-5">
                    <h2 className="text-base font-bold">Penyesuaian stok</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Stok saat ini:{' '}
                        <span className="font-medium">{product.stock}</span>.
                        Catat barang masuk atau keluar tanpa mengubah data
                        produk lainnya.
                    </p>
                    <Form
                        {...ProductStockController.update.form({
                            store: store.slug,
                            product: product.slug,
                        })}
                        className="mt-4 flex flex-wrap items-end gap-3"
                    >
                        {({ processing, errors }) => (
                            <>
                                <div className="grid gap-2">
                                    <Label htmlFor="direction">Jenis</Label>
                                    <select
                                        id="direction"
                                        name="direction"
                                        defaultValue="in"
                                        className={`${selectClass} w-32`}
                                    >
                                        <option value="in">Masuk (+)</option>
                                        <option value="out">Keluar (−)</option>
                                    </select>
                                    <InputError message={errors.direction} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="quantity">Jumlah</Label>
                                    <Input
                                        id="quantity"
                                        name="quantity"
                                        type="number"
                                        min={1}
                                        required
                                        placeholder="mis. 10"
                                        className="w-32"
                                    />
                                    <InputError message={errors.quantity} />
                                </div>
                                <Button disabled={processing}>
                                    Simpan Stok
                                </Button>
                            </>
                        )}
                    </Form>
                </div>

                <div className="max-w-xl rounded-lg border border-destructive/50 bg-card p-5">
                    <h2 className="text-base font-bold text-destructive">
                        Hapus produk
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Produk ini akan dihapus permanen dari toko.
                    </p>
                    <Button
                        variant="destructive"
                        className="mt-4"
                        onClick={remove}
                    >
                        Hapus Produk
                    </Button>
                </div>
            </div>
        </>
    );
}

EditProduct.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Edit Produk', href: '/stores' },
    ],
};
