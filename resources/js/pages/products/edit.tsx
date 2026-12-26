import { Form, Head, router } from '@inertiajs/react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { ProductForm } from '@/components/toko-forms';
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
            <div className="flex flex-col gap-6 p-4 md:p-6">
                <Heading title="Edit Produk" description={product.name} />
                <ProductForm
                    store={store}
                    product={product}
                    categories={categories}
                />

                <div className="max-w-xl rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border">
                    <h2 className="font-medium">Penyesuaian stok</h2>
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
                                        className="flex h-9 w-32 rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 md:text-sm"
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

                <div className="max-w-xl rounded-xl border border-destructive/40 p-5">
                    <h2 className="font-medium text-destructive">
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
