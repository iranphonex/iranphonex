import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://usrkdmftnkabgqsnsmjd.supabase.co";
const SUPABASE_KEY = "sb_publishable_SzgUQW07hkHlXdu-Eo323g_uimJ9A1z";

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

console.log("Iranphonex connected!");

async function loadProducts() {
  const productList = document.getElementById("product-list");

  productList.innerHTML = "<p>در حال دریافت محصولات...</p>";

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Supabase error:", error);
    productList.textContent = "دریافت محصولات با خطا مواجه شد.";
    return;
  }

  if (!data || data.length === 0) {
    productList.textContent = "هنوز محصولی ثبت نشده است.";
    return;
  }

  productList.replaceChildren();

  data.forEach(product => {
    const card = document.createElement("article");
    card.className = "product";

    const name = document.createElement("h3");
    name.textContent = product.name || "محصول بدون نام";

    const brand = document.createElement("p");
    brand.textContent = "برند: " + (product.brand || "-");

    const model = document.createElement("p");
    model.textContent = "مدل: " + (product.model || "-");

    const price = document.createElement("p");
    const amount = Number(product.price);

    price.textContent = "قیمت: " +
      (Number.isFinite(amount) ? amount.toLocaleString("fa-IR") : "-") +
      " تومان";

    const stock = document.createElement("p");
    stock.textContent = "موجودی: " + (product.stock ?? 0);

    card.append(name, brand, model, price, stock);
    productList.appendChild(card);
  });
}

loadProducts();