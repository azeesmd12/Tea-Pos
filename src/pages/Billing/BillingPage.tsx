import { BillingWorkspace } from "../../features/bills/components/BillingWorkspace";

import { useEffect } from "react";
import { useAppDispatch } from "../../app/hooks";
import { fetchProducts } from "../../features/products/productsSlice";

export function BillingPage() {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);
  return <BillingWorkspace />;
}
