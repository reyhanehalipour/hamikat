// data/treeData.ts
import { TreeNode } from "@/types/tree";

export const initialTree: TreeNode = {
  id: "root",
  label: "حساب‌های اصلی",
  children: [
    {
      id: "asset-current",
      label: "دارایی‌های جاری",
      children: [
        {
          id: "cash",
          label: "وجوه نقد",
          children: [
            { id: "cash-10101", label: "10101 تنخواه" },
            { id: "cash-10102", label: "10102 بانک" },
          ],
        },
        {
          id: "receivables",
          label: "حساب‌های دریافتی",
          children: [
            { id: "receivable-10301", label: "حساب‌های دریافتی حامی کت 10301" },
          ],
        },
      ],
    },
    { id: "asset-noncurrent", label: "دارایی‌های غیرجاری" },
    {
      id: "liability-current",
      label: "بدهی‌های جاری",
      children: [
        {
          id: "payable-commercial",
          label: "حساب‌های پرداختی تجاری 301",
          children: [
            { id: "payable-commercial-1", label: "کیف پول پرداختی خریدار" },
            { id: "payable-commercial-2", label: "حساب‌های پرداختی فروشگاه" },
            { id: "payable-commercial-3", label: "حساب‌های پرداختی فروشنده" },
            { id: "payable-commercial-4", label: "حساب‌های پرداختی پیک" },
          ],
        },
        {
          id: "payable-noncommercial",
          label: "حساب‌های پرداختی غیرتجاری 302",
          children: [
            { id: "tax-payable", label: "مالیات‌های پرداختی" },
            { id: "insurance-payable", label: "بیمه پرداختی" },
            { id: "vat-payable", label: "ارزش افزوده پرداختی" },
            { id: "supplier-cost", label: "تامین کننده هزینه" },
            { id: "salary-payable", label: "حقوق پرداختی" },
          ],
        },
      ],
    },
    { id: "liability-noncurrent", label: "بدهی‌های غیرتجاری" },
    { id: "equity", label: "حقوق صاحبان سهام" },
    {
      id: "revenue",
      label: "درآمد",
      children: [
        {
          id: "revenue-operational",
          label: "درآمدهای عملیاتی",
          children: [
            { id: "revenue-store-trip-go", label: "درآمد سفر رفت به فروشگاه" },
            { id: "revenue-customer-trip-go", label: "درآمد سفر رفت به خریدار" },
            { id: "revenue-store-trip-return", label: "درآمد سفر برگشت به فروشگاه" },
            { id: "revenue-warehouse-trip-go", label: "درآمد سفر رفت به انبار" },
            { id: "revenue-store-warehouse", label: "درآمد سفر رفت به انبار فروشگاه" },
            { id: "revenue-customer-warehouse", label: "درآمد سفر رفت به انبار خریدار" },
          ],
        },
        {
          id: "revenue-nonoperational",
          label: "درآمدهای غیرعملیاتی",
          children: [{ id: "revenue-other", label: "درآمد غیرعملیاتی نمونه" }],
        },
      ],
    },
    { id: "cogs", label: "قیمت تمام شده" },
    { id: "expenses", label: "هزینه‌ها" },
    {
      id: "regulatory-accounts",
      label: "حساب‌های انتظامی",
      children: [
        { id: "regulatory-delivery", label: "حساب‌های انتظامی سفیر" },
        { id: "regulatory-store", label: "حساب‌های انتظامی فروشگاه" },
        { id: "regulatory-warehouse", label: "حساب‌های انتظامی انبار" },
      ],
    },
  ],
};
